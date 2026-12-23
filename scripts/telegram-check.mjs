// Verifies the bot token, lists chats that have written to the bot and, once a
// chat ID is configured, sends a test message. Usage: npm run telegram:check
import { existsSync } from "node:fs";

for (const file of [".env.local", ".env"]) if (existsSync(file)) process.loadEnvFile(file);

const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID?.trim();
const base = process.env.TELEGRAM_API_BASE?.trim() || "https://api.telegram.org";

if (!token) {
  console.error("TELEGRAM_BOT_TOKEN is empty. Add it to .env.local first.");
  process.exit(1);
}

async function call(method, params) {
  let response;
  try {
    response = await fetch(`${base}/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params ?? {}),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    console.error(`Could not reach Telegram for ${method}. Check your connection.`);
    process.exit(1);
  }
  const data = await response.json();
  if (!data.ok) {
    console.error(`${method} failed: ${data.description}`);
    process.exit(1);
  }
  return data.result;
}

const me = await call("getMe");
console.log(`Token is valid: @${me.username}`);

if (chatId) {
  await call("sendMessage", { chat_id: chatId, text: "Your portfolio inquiries will arrive in this chat." });
  console.log(`Test message sent to chat ${chatId}.`);
} else {
  const updates = await call("getUpdates");
  const chats = new Map(
    updates.flatMap((u) => (u.message?.chat ? [[u.message.chat.id, u.message.chat]] : [])),
  );
  if (chats.size === 0) {
    console.log(`No messages yet. Open https://t.me/${me.username}, press Start, then run this again.`);
  } else {
    console.log("Set TELEGRAM_ADMIN_CHAT_ID to one of these:");
    for (const [id, chat] of chats) console.log(`  ${id}  ${chat.title ?? chat.first_name ?? ""} ${chat.username ? `@${chat.username}` : ""}`);
  }
}
