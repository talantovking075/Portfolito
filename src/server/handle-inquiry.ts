import "server-only";
import { createHash } from "node:crypto";
import {
  inquirySchema,
  submissionMetaSchema,
  type FieldErrorCode,
  type Inquiry,
  type InquiryInput,
  type SubmitErrorCode,
  type SubmitResponse,
} from "@/lib/inquiry";
import { RateLimiter } from "./rate-limit";
import { sendInquiry } from "./telegram";

const MINUTE = 60_000;
const MAX_BODY_BYTES = 16_384;
const MIN_FILL_MS = 2500;
const MAX_LINKS = 5;

const requestLimiter = new RateLimiter(20, 10 * MINUTE); // every request, valid or not
const inquiryLimiter = new RateLimiter(3, 10 * MINUTE); // delivered inquiries per visitor
const globalLimiter = new RateLimiter(40, 60 * MINUTE); // protects the owner's chat from a flood
const duplicateGuard = new RateLimiter(1, 30 * MINUTE); // the same inquiry sent twice

const STATUS: Record<SubmitErrorCode, number> = {
  validation: 422,
  rejected: 400,
  duplicate: 409,
  rateLimited: 429,
  unavailable: 503,
  delivery: 502,
  network: 500,
};

function fail(
  error: SubmitErrorCode,
  extra: { fields?: Partial<Record<keyof InquiryInput, FieldErrorCode>>; retryAfter?: number } = {},
) {
  const body: SubmitResponse = { ok: false, error, ...(extra.fields && { fields: extra.fields }) };
  return Response.json(body, {
    status: STATUS[error],
    headers: extra.retryAfter ? { "Retry-After": String(extra.retryAfter) } : undefined,
  });
}

function clientIp(request: Request): string {
  // Vercel and most reverse proxies overwrite x-real-ip, so a visitor cannot spoof it there.
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function isCrossOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

const fingerprint = (inquiry: Inquiry) =>
  createHash("sha256")
    .update([inquiry.telegram, inquiry.contactValue, inquiry.description].join("\n").toLowerCase())
    .digest("hex");

export async function handleInquiry(request: Request): Promise<Response> {
  if (isCrossOrigin(request)) return fail("rejected");
  if (!request.headers.get("content-type")?.includes("application/json")) return fail("rejected");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return fail("rejected");

  const ip = clientIp(request);
  const blockedFor = requestLimiter.take(ip);
  if (blockedFor) return fail("rateLimited", { retryAfter: blockedFor });

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return fail("rejected");
    payload = JSON.parse(raw);
  } catch {
    return fail("rejected");
  }

  const meta = submissionMetaSchema.safeParse(payload);
  if (!meta.success || meta.data.nickname2 || meta.data.elapsedMs < MIN_FILL_MS) return fail("rejected");

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    const fields: Partial<Record<keyof InquiryInput, FieldErrorCode>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof InquiryInput | undefined;
      if (key && !fields[key]) fields[key] = issue.message as FieldErrorCode;
    }
    return fail("validation", { fields });
  }

  const inquiry = parsed.data;
  if ((inquiry.description.match(/https?:\/\//gi) ?? []).length > MAX_LINKS) return fail("rejected");

  const hash = fingerprint(inquiry);
  if (duplicateGuard.take(hash)) return fail("duplicate");

  const visitorWait = inquiryLimiter.take(ip);
  const globalWait = visitorWait ? 0 : globalLimiter.take("all");
  if (visitorWait || globalWait) {
    duplicateGuard.refund(hash);
    if (globalWait) inquiryLimiter.refund(ip);
    return fail("rateLimited", { retryAfter: visitorWait || globalWait });
  }

  const result = await sendInquiry(inquiry, meta.data.locale);
  if (!result.ok) {
    duplicateGuard.refund(hash);
    inquiryLimiter.refund(ip);
    globalLimiter.refund("all");
    return fail(result.reason === "not-configured" ? "unavailable" : "delivery");
  }
  return Response.json({ ok: true } satisfies SubmitResponse);
}
