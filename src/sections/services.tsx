import { ServiceList } from "@/components/service-list";
import { ServiceSketch } from "@/components/service-sketch";
import { services } from "@/data/services";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Services({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { services: copy } = dict;
  return (
    <section id="services" aria-labelledby="services-title" className="band flip py-24 lg:py-36">
      <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <h2 id="services-title" className="display display-xl" data-reveal>
          {copy.title}
        </h2>
        <p className="max-w-md text-lg text-muted lg:justify-self-end" data-reveal>
          {copy.lead}
        </p>
      </div>
      <ServiceList
        labels={{ includes: copy.includes, solves: copy.solves, receives: copy.receives }}
        items={services.map((service) => ({
          id: service.id,
          title: service.title[locale],
          problem: service.problem[locale],
          includes: service.includes[locale],
          receives: service.receives[locale],
          cta: service.cta[locale],
          href: `/${locale}?type=${service.id}#contact`,
          sketch: <ServiceSketch id={service.id} />,
        }))}
      />
    </section>
  );
}
