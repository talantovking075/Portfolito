import "server-only";
import { personalInfo } from "@/config/site";
import type { BudgetRange, Inquiry, ProjectType } from "@/lib/inquiry";

const TIMEOUT_MS = 8000;

const TYPE_LABELS: Record<ProjectType, string> = {
  website: "Website development",
  "telegram-bot": "Telegram bot development",
  backend: "Backend development",
  "full-stack": "Full-stack development",
  other: "Something else",
};

const BUDGET_LABELS: Record<BudgetRange, string> = {
  "under-300": "Under $300",
  "300-1000": "$300 – $1,000",
  "1000-3000": "$1,000 – $3,000",
  "over-3000": "Over $3,000",
  unsure: "Not sure yet",
};

export const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function formatInquiry(inquiry: Inquiry, locale: string, date = new Date()): string {
  const submitted = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: personalInfo.timeZone,
  }).format(date);

  const row = (label: string, value: string) => `<b>${label}:</b> ${escapeHtml(value)}`;
  const contact =
    inquiry.contactMethod === "telegram" ? `@${inquiry.telegram}` : inquiry.contactValue;

  return [
    "<b>New project inquiry</b>",
    "",
    row("Client", inquiry.name),
    row("Reply via", `${inquiry.contactMethod} (${contact})`),
    ...(inquiry.telegram && inquiry.contactMethod !== "telegram"
      ? [row("Telegram", `@${inquiry.telegram}`)]
      : []),
    row("Service", TYPE_LABELS[inquiry.projectType]),
    ...(inquiry.budget ? [row("Budget", BUDGET_LABELS[inquiry.budget])] : []),
    "",
    "<b>Project</b>",
    escapeHtml(inquiry.description),
    "",
    `<i>${escapeHtml(submitted)} (Tashkent), site language: ${escapeHtml(locale.toUpperCase())}</i>`,
  ].join("\n");
}

export type DeliveryResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

interface BotResponse {
  ok: boolean;
  description?: string;
  parameters?: { retry_after?: number };
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function sendInquiry(inquiry: Inquiry, locale: string): Promise<DeliveryResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID?.trim();
  if (!token || !chatId) {
    console.error("[inquiry] TELEGRAM_BOT_TOKEN or TELEGRAM_ADMIN_CHAT_ID is not set");
    return { ok: false, reason: "not-configured" };
  }

  const base = process.env.TELEGRAM_API_BASE?.trim() || "https://api.telegram.org";
  const body = JSON.stringify({
    chat_id: chatId,
    text: formatInquiry(inquiry, locale),
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    ...(inquiry.telegram && {
      reply_markup: {
        inline_keyboard: [
          [{ text: `Reply to @${inquiry.telegram}`, url: `https://t.me/${inquiry.telegram}` }],
        ],
      },
    }),
  });

  // One retry, and only when Telegram answered: after a timeout the message may
  // already have been delivered, so sending again could duplicate it.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(`${base}/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (response.ok) return { ok: true };

      const data = (await response.json().catch(() => null)) as BotResponse | null;
      console.error(`[inquiry] Telegram ${response.status}: ${data?.description ?? "no description"}`);

      const retryAfter = data?.parameters?.retry_after ?? 1;
      const retryable = response.status >= 500 || (response.status === 429 && retryAfter <= 3);
      if (!retryable) break;
      if (attempt === 0) await wait(retryAfter * 1000);
    } catch (error) {
      // Log the error name only: a fetch error can carry the URL, which holds the token.
      console.error(`[inquiry] Telegram request failed: ${error instanceof Error ? error.name : "unknown"}`);
      break;
    }
  }
  return { ok: false, reason: "failed" };
}
