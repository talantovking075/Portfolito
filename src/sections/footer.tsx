import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { OneMark } from "@/components/one-mark";
import { personalInfo } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { nav, ui, footer } = dict;
  const home = `/${locale}`;
  return (
    <footer className="band overflow-hidden border-t border-line pt-14">
      <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-10">
        <nav aria-label={footer.nav}>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 font-medium">
            {(Object.keys(nav) as Array<keyof typeof nav>).map((id) => (
              <li key={id}>
                <Link href={`${home}#${id}`} className="text-link">
                  {nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ContactLinks ui={ui} variant="icons" className="-ml-3 flex" />
          <a href="#top" className="key bg-raise" aria-label={ui.backToTop} title={ui.backToTop}>
            <ArrowUp className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-1 text-sm text-muted">
        <span>{footer.line}</span>
        <span>
          © {new Date().getFullYear()} {personalInfo.brand}. {footer.rights}
        </span>
      </p>
      <div className="footer-word display mt-12" aria-hidden="true" data-reveal>
        T
        <OneMark className="footer-one" />
        lantov
      </div>
    </footer>
  );
}
