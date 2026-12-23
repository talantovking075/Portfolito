export const locales = ["en", "uz", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "t1_locale";

export const localeNames: Record<Locale, string> = {
  en: "English",
  uz: "O‘zbekcha",
  ru: "Русский",
};

export const ogLocales: Record<Locale, string> = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" };

/** A piece of content that exists in every language. */
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Swaps the locale segment of a path: ("/en/projects/x", "ru") → "/ru/projects/x". */
export function swapLocale(pathname: string, next: Locale): string {
  const [, first, ...rest] = pathname.split("/");
  const tail = isLocale(first) ? rest : [first, ...rest].filter(Boolean);
  return ["", next, ...tail].join("/") || `/${next}`;
}
