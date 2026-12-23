import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { inquirySchema, normalizeTelegram, type InquiryInput } from "@/lib/inquiry";

const valid: InquiryInput = {
  name: "Aziza Karimova",
  telegram: "@aziza_k",
  contactMethod: "telegram",
  contactValue: "",
  projectType: "telegram-bot",
  budget: "300-1000",
  description: "I need a bot that takes orders for my bakery & shows <today's> menu.",
};
const meta = { nickname2: "", elapsedMs: 9000, locale: "en" };

const codes = (input: unknown) => {
  const result = inquirySchema.safeParse(input);
  return result.success ? [] : result.error.issues.map((i) => i.message);
};

describe("inquiry schema", () => {
  it("accepts a valid inquiry", () => expect(codes(valid)).toEqual([]));
  it.each(["@aziza_k", "aziza_k", "https://t.me/aziza_k", "t.me/aziza_k?start=1"])("normalises %s", (v) =>
    expect(normalizeTelegram(v)).toBe("aziza_k"),
  );
  it("needs a username when replying on Telegram", () =>
    expect(codes({ ...valid, telegram: "" })).toEqual(["telegramRequired"]));
  it("treats the username as optional for other methods", () =>
    expect(codes({ ...valid, telegram: "", contactMethod: "phone", contactValue: "+998 90 123 45 67" })).toEqual([]));
  it("checks phone and email", () => {
    expect(codes({ ...valid, contactMethod: "phone", contactValue: "call me" })).toEqual(["phoneInvalid"]);
    expect(codes({ ...valid, contactMethod: "email", contactValue: "a@b" })).toEqual(["emailInvalid"]);
  });
  it("rejects thin descriptions", () =>
    expect(codes({ ...valid, description: "a site" })).toEqual(["descriptionTooShort"]));
});

describe("POST /api/inquiry", () => {
  let POST: (request: Request) => Promise<Response>;
  const telegram = vi.fn<typeof fetch>();

  const post = (body: unknown, headers: Record<string, string> = {}) =>
    POST(
      new Request("http://site.test/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", host: "site.test", "x-real-ip": "1.1.1.1", ...headers },
        body: typeof body === "string" ? body : JSON.stringify(body),
      }),
    );
  const text = (n: number) => ({ ...valid, ...meta, description: `Inquiry number ${n}, with enough detail to pass.` });

  beforeEach(async () => {
    vi.resetModules(); // fresh limiter state for each test
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "123:SECRET");
    vi.stubEnv("TELEGRAM_ADMIN_CHAT_ID", "42");
    vi.stubGlobal("fetch", telegram);
    vi.spyOn(console, "error").mockImplementation(() => {});
    telegram.mockReset().mockImplementation(async () => Response.json({ ok: true, result: {} }));
    ({ POST } = await import("@/app/api/inquiry/route"));
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("delivers a formatted, escaped message", async () => {
    const response = await post({ ...valid, ...meta });
    expect(response.status).toBe(200);
    const [url, init] = telegram.mock.calls[0]!;
    expect(url).toBe("https://api.telegram.org/bot123:SECRET/sendMessage");
    const sent = JSON.parse(init!.body as string);
    expect(sent.chat_id).toBe("42");
    expect(sent.text).toContain("<b>Client:</b> Aziza Karimova");
    expect(sent.text).toContain("<b>Service:</b> Telegram bot development");
    expect(sent.text).toContain("<b>Budget:</b> $300 – $1,000");
    expect(sent.text).toContain("bakery &amp; shows &lt;today's&gt; menu");
    expect(sent.text).toMatch(/Tashkent/);
    expect(sent.reply_markup.inline_keyboard[0][0].url).toBe("https://t.me/aziza_k");
  });

  it("omits the budget when it was not given", async () => {
    await post({ ...valid, ...meta, budget: "" });
    expect(JSON.parse(telegram.mock.calls[0]![1]!.body as string).text).not.toContain("Budget");
  });

  it("returns field errors without contacting Telegram", async () => {
    const response = await post({ ...valid, ...meta, name: "" });
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({ ok: false, error: "validation", fields: { name: "nameRequired" } });
    expect(telegram).not.toHaveBeenCalled();
  });

  it.each([
    ["a filled honeypot", { nickname2: "bot" }, {}],
    ["an instant submission", { elapsedMs: 100 }, {}],
    ["link spam", { description: "https://a.b ".repeat(8) }, {}],
    ["another origin", {}, { origin: "https://evil.test" }],
    ["a non-JSON body type", {}, { "Content-Type": "text/plain" }],
  ])("rejects %s", async (_label, body, headers) => {
    const response = await post({ ...valid, ...meta, ...body }, headers as Record<string, string>);
    expect(response.status).toBe(400);
    expect(telegram).not.toHaveBeenCalled();
  });

  it("rejects malformed and oversized bodies", async () => {
    expect((await post("{nope")).status).toBe(400);
    expect((await post({ ...valid, ...meta, description: "x".repeat(20_000) })).status).toBe(400);
  });

  it("blocks a duplicate", async () => {
    await post({ ...valid, ...meta });
    expect((await post({ ...valid, ...meta })).status).toBe(409);
    expect(telegram).toHaveBeenCalledTimes(1);
  });

  it("limits each visitor to three inquiries per window", async () => {
    for (let i = 0; i < 3; i++) expect((await post(text(i))).status).toBe(200);
    const blocked = await post(text(4));
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThan(0);
    expect((await post(text(5), { "x-real-ip": "2.2.2.2" })).status).toBe(200);
  });

  it("reports missing configuration", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
    const response = await post({ ...valid, ...meta });
    expect(response.status).toBe(503);
    expect((await response.json()).error).toBe("unavailable");
  });

  it("lets the visitor try again after Telegram fails, and never logs the token", async () => {
    telegram.mockImplementationOnce(async () =>
      Response.json({ ok: false, description: "chat not found" }, { status: 400 }),
    );
    expect((await post({ ...valid, ...meta })).status).toBe(502);
    telegram.mockRejectedValueOnce(new Error("connect https://api.telegram.org/bot123:SECRET"));
    expect((await post({ ...valid, ...meta })).status).toBe(502);
    expect((await post({ ...valid, ...meta })).status).toBe(200);
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain("SECRET");
  });

  it("retries once when Telegram has a server error", async () => {
    telegram.mockImplementationOnce(async () => Response.json({ ok: false }, { status: 500 }));
    expect((await post({ ...valid, ...meta })).status).toBe(200);
    expect(telegram).toHaveBeenCalledTimes(2);
  });
});
