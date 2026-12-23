import type { CSSProperties } from "react";
import { ContactLinks } from "@/components/contact-links";
import { HeroOne } from "@/components/hero-one";
import { PlateLink } from "@/components/plate-link";
import { personalInfo } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero({ dict, home }: { dict: Dictionary; home: string }) {
  const { hero, ui } = dict;
  return (
    <section className="band hero flex min-h-svh flex-col pt-[calc(var(--header)+1.75rem)] pb-8 md:pt-[calc(var(--header)+2.5rem)]">
      <h1 className="sr-only">
        {personalInfo.brand}: {hero.greeting}, {hero.role}
      </h1>

      <div className="hero-word">
        <span className="hero-letter" style={at(0)} aria-hidden="true">T</span>
        <HeroOne label={hero.visualLabel} />
        {["L", "A", "N"].map((letter, i) => (
          <span key={letter} className={`hero-letter ${letter === "A" ? "hero-a" : ""}`} style={at(i + 2)} aria-hidden="true">
            {letter}
          </span>
        ))}
        <span className="hero-break hidden" aria-hidden="true" />
        {["T", "O", "V"].map((letter, i) => (
          <span key={letter} className={`hero-letter ${i === 0 ? "hero-t2" : ""}`} style={at(i + 5)} aria-hidden="true">
            {letter}
          </span>
        ))}
      </div>

      <div className="hero-below mt-auto pt-10 md:pt-14">
        <div className="hero-in hero-id" style={at(0)}>
          <p className="font-semibold">{hero.greeting}</p>
          <p>{hero.role}</p>
          <p className="text-muted">{hero.location}</p>
          {personalInfo.availability && <p className="text-emerald-text">{hero[personalInfo.availability]}</p>}
        </div>
        <div>
          <p className="hero-in display text-[clamp(2.5rem,5.2vw,5.4rem)]" style={at(1)}>
            {hero.headlineA} <span className="text-gold-large">{hero.headlineB}</span>
          </p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
            <div>
              <p className="hero-in max-w-lg text-lg text-muted" style={at(2)}>
                {hero.intro}
              </p>
              <div className="hero-in mt-7 flex flex-wrap gap-x-4 gap-y-4" style={at(3)}>
                <PlateLink href={`${home}#contact`}>{hero.ctaPrimary}</PlateLink>
                <PlateLink href={`${home}#projects`} quiet>
                  {hero.ctaSecondary}
                </PlateLink>
              </div>
            </div>
            <div className="hero-in" style={at(4)}>
              <ContactLinks ui={ui} variant="icons" className="-mx-3 flex" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
