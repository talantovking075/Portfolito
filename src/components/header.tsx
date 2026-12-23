"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import { useHeaderState } from "@/hooks/use-header-state";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/format";
import { ContactLinks } from "./contact-links";
import { LanguageSwitcher } from "./language-switcher";
import { PlateLink } from "./plate-link";
import { ThemeToggle } from "./theme-toggle";
import { Wordmark } from "./wordmark";

const SECTIONS = ["about", "skills", "projects", "services", "contact"] as const;

interface HeaderProps {
  locale: Locale;
  nav: Dictionary["nav"];
  ui: Dictionary["ui"];
  cta: string;
}

export function Header({ locale, nav, ui, cta }: HeaderProps) {
  const pathname = usePathname();
  const active = useActiveSection(SECTIONS, pathname);
  const state = useHeaderState();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // <dialog> supplies the focus trap, Escape handling and inert background.
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const home = `/${locale}`;
  // Project pages open on dark artwork, whichever theme is active.
  const onArtwork = state === "top" && pathname.includes("/projects/");
  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-40 h-(--header) px-(--gutter) transition-[translate,background-color] duration-500 ease-out focus-within:translate-y-0",
        onArtwork && "on-dark text-fg",
        state !== "top" && "bg-bg/94",
        state === "hidden" && !open && "-translate-y-full",
      )}
    >
      <div className="flex h-full items-center justify-between gap-6">
        <Link href={home} aria-label={ui.home} className="py-2">
          <Wordmark />
        </Link>

        <nav aria-label={ui.mainNavigation} className="hidden lg:block">
          <ul className="flex gap-1">
            {SECTIONS.map((id) => (
              <li key={id}>
                <Link
                  href={`${home}#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className="group relative block px-3.5 py-2 font-medium"
                >
                  {nav[id]}
                  <span
                    className={cx(
                      "absolute inset-x-3.5 bottom-1 h-[3px] origin-left bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100",
                      active === id ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitcher locale={locale} label={ui.language} className="hidden sm:block" />
          <ThemeToggle toLight={ui.toLight} toDark={ui.toDark} />
          <button type="button" className="key lg:hidden" aria-label={ui.openMenu} onClick={() => setOpen(true)}>
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={ui.menu}
        className="menu m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-bg px-(--gutter) pb-8 text-fg"
      >
        <div className="flex h-(--header) items-center justify-between">
          <Wordmark />
          <button type="button" className="key" aria-label={ui.closeMenu} onClick={() => setOpen(false)}>
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <div className="flex min-h-[calc(100dvh-var(--header)-2rem)] flex-col justify-between gap-8">
          <nav aria-label={ui.mainNavigation}>
            <ul className="mt-4">
              {SECTIONS.map((id, i) => (
                <li key={id} className="menu-item border-b border-line" style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={`${home}#${id}`}
                    onClick={() => setOpen(false)}
                    className="display block py-3.5 text-[clamp(2.6rem,13vw,4.5rem)]"
                  >
                    {nav[id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-item space-y-5" style={{ "--i": 6 } as CSSProperties}>
            <PlateLink href={`${home}#contact`} onClick={() => setOpen(false)} className="w-full">
              {cta}
            </PlateLink>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ContactLinks ui={ui} variant="icons" className="-ml-3 flex" />
              <LanguageSwitcher locale={locale} label={ui.language} />
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
