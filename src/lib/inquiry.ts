import { z } from "zod";

/**
 * The inquiry contract, shared by the form and the API route.
 * Error messages are codes; the UI looks them up in the active dictionary.
 */

export const projectTypes = ["website", "telegram-bot", "backend", "full-stack", "other"] as const;
export const contactMethods = ["telegram", "phone", "email"] as const;
export const budgetRanges = ["under-300", "300-1000", "1000-3000", "over-3000", "unsure"] as const;

export type ProjectType = (typeof projectTypes)[number];
export type ContactMethod = (typeof contactMethods)[number];
export type BudgetRange = (typeof budgetRanges)[number];

export const DESCRIPTION_MAX = 2000;

export type FieldErrorCode =
  | "nameRequired"
  | "nameTooLong"
  | "telegramRequired"
  | "telegramInvalid"
  | "phoneInvalid"
  | "emailInvalid"
  | "methodRequired"
  | "typeRequired"
  | "budgetInvalid"
  | "descriptionTooShort"
  | "descriptionTooLong";

const code = (value: FieldErrorCode) => value;

/** Accepts "name", "@name", "t.me/name" or a full link and returns the bare username. */
export function normalizeTelegram(value: string): string {
  return value
    .trim()
    .replace(/^(?:https?:\/\/)?(?:www\.)?(?:t|telegram)\.me\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "");
}

const TELEGRAM_RE = /^[a-z][a-z0-9_]{3,31}$/i;
const PHONE_RE = /^\+?[\d\s().-]+$/;

const isPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").length;
  return PHONE_RE.test(value) && digits >= 7 && digits <= 15;
};

export const inquirySchema = z
  .object({
    name: z.string().trim().min(2, code("nameRequired")).max(80, code("nameTooLong")),
    telegram: z.string().max(100, code("telegramInvalid")).transform(normalizeTelegram),
    contactMethod: z.enum(contactMethods, { error: code("methodRequired") }),
    /** Phone number or email address; unused when the method is Telegram. */
    contactValue: z.string().trim().max(120),
    projectType: z.enum(projectTypes, { error: code("typeRequired") }),
    budget: z.union([z.enum(budgetRanges), z.literal("")], { error: code("budgetInvalid") }),
    description: z
      .string()
      .trim()
      .min(20, code("descriptionTooShort"))
      .max(DESCRIPTION_MAX, code("descriptionTooLong")),
  })
  .superRefine((data, ctx) => {
    const fail = (path: string, message: FieldErrorCode) =>
      ctx.addIssue({ code: "custom", path: [path], message });

    if (data.telegram && !TELEGRAM_RE.test(data.telegram)) fail("telegram", "telegramInvalid");
    if (data.contactMethod === "telegram" && !data.telegram) fail("telegram", "telegramRequired");
    if (data.contactMethod === "phone" && !isPhone(data.contactValue)) fail("contactValue", "phoneInvalid");
    if (data.contactMethod === "email" && !z.email().safeParse(data.contactValue).success)
      fail("contactValue", "emailInvalid");
  });

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;

/** Sent alongside the form fields; used only for spam screening. */
export const submissionMetaSchema = z.object({
  /** Honeypot: hidden from people, filled in by naive bots. */
  nickname2: z.string().max(200).optional().default(""),
  elapsedMs: z.number().nonnegative(),
  locale: z.string().max(5),
});

export type SubmitErrorCode =
  | "validation"
  | "rejected"
  | "duplicate"
  | "rateLimited"
  | "unavailable"
  | "delivery"
  | "network";

export type SubmitResponse =
  | { ok: true }
  | { ok: false; error: SubmitErrorCode; fields?: Partial<Record<keyof InquiryInput, FieldErrorCode>> };
