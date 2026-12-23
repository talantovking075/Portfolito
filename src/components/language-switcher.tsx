"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localeNames, locales, swapLocale, type Locale } from "@/i18n/config";
import { cx } from "@/lib/format";

const YEAR = 60 * 60 * 24 * 365;

function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${YEAR}; samesite=lax`;
}

export function LanguageSwitcher({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex">
        {locales.map((item) => (
          <li key={item}>
            <Link
              href={swapLocale(pathname, item)}
              hrefLang={item}
              lang={item}
              scroll={false}
              aria-current={item === locale ? "true" : undefined}
              aria-label={`${item.toUpperCase()}, ${localeNames[item]}`}
              title={localeNames[item]}
              onClick={() => remember(item)}
              className={cx(
                "flex h-11 min-w-10 items-center justify-center rounded-key text-sm font-semibold uppercase transition-colors",
                item === locale ? "text-gold-text" : "text-muted hover:text-fg",
              )}
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
