import type { Localized } from "./config";

/** Error-page copy. Kept apart so the client bundle does not pull in every dictionary. */
export const failure: Localized<{ title: string; body: string; cta: string }> = {
  en: { title: "Something broke on this page.", body: "Reload it. If it happens again, write to me on Telegram.", cta: "Reload" },
  uz: { title: "Bu sahifada xatolik yuz berdi.", body: "Sahifani yangilang. Takrorlansa, Telegram’da yozing.", cta: "Yangilash" },
  ru: { title: "На этой странице произошла ошибка.", body: "Обновите её. Если повторится, напишите мне в Telegram.", cta: "Обновить" },
};
