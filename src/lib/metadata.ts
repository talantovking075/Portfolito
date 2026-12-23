import type { Metadata } from "next";
import { personalInfo } from "@/config/site";
import { defaultLocale, locales, ogLocales, type Locale } from "@/i18n/config";

interface PageMeta {
  locale: Locale;
  /** Path after the locale, for example "/projects/mixlingo". */
  path: string;
  title: string;
  description: string;
}

export function pageMetadata({ locale, path, title, description }: PageMeta): Metadata {
  const url = `/${locale}${path}`;
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: personalInfo.brand };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((item) => [item, `/${item}${path}`])),
        "x-default": `/${defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: personalInfo.brand,
      title,
      description,
      url,
      images: [image],
      locale: ogLocales[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => ogLocales[item]),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
