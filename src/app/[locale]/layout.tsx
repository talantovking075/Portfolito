import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DocumentState } from "@/components/document-state";
import { Header } from "@/components/header";
import { Loader } from "@/components/loader";
import { RevealObserver } from "@/components/reveal-observer";
import { personalInfo, siteUrl } from "@/config/site";
import { getDictionary } from "@/i18n";
import { isLocale, locales } from "@/i18n/config";
import { bootScript } from "@/lib/boot";
import { Footer } from "@/sections/footer";
import "../globals.css";

const text = Sofia_Sans({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const condensed = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-condensed",
  display: "swap",
});

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: personalInfo.brand,
  applicationName: personalInfo.brand,
  authors: [{ name: personalInfo.fullName, url: siteUrl }],
  creator: personalInfo.fullName,
};

export const viewport: Viewport = {
  themeColor: [{ color: "#090b0a" }],
  colorScheme: "dark light",
};

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={`${text.variable} ${condensed.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body id="top">
        <DocumentState />
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-key bg-gold px-4 py-2.5 font-semibold text-ink focus:translate-y-0"
        >
          {dict.ui.skipToContent}
        </a>
        <Loader label={dict.ui.loading} />
        <Header locale={locale} nav={dict.nav} ui={dict.ui} cta={dict.hero.ctaPrimary} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer dict={dict} locale={locale} />
        <RevealObserver />
        <noscript>
          <style>{`.fold{grid-template-rows:1fr!important}.fold>div{visibility:visible!important}.sketch [data-draw]{stroke-dashoffset:0!important}.sketch [data-pop]{opacity:1!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
