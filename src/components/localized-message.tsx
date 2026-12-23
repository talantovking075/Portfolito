"use client";
import { useParams } from "next/navigation";
import type { ReactNode } from "react";
import { defaultLocale, isLocale, type Locale, type Localized } from "@/i18n/config";

/** For not-found and error pages, which receive no params from Next. */
export function useLocale(): Locale {
  const { locale } = useParams<{ locale?: string }>();
  return isLocale(locale) ? locale : defaultLocale;
}

export interface MessageCopy {
  title: string;
  body: string;
  cta: string;
}

export function LocalizedMessage({ copy, action }: { copy: Localized<MessageCopy>; action: (cta: string, locale: Locale) => ReactNode }) {
  const locale = useLocale();
  const { title, body, cta } = copy[locale];
  return (
    <section className="band flex min-h-svh flex-col justify-center py-32">
      <h1 className="display display-xl max-w-[12ch]">{title}</h1>
      <p className="mt-6 max-w-md text-lg text-muted">{body}</p>
      <div className="mt-9">{action(cta, locale)}</div>
    </section>
  );
}
