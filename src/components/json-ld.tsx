import { contactInfo, personalInfo, siteUrl, socialLinks } from "@/config/site";
import { services } from "@/data/services";
import { skillGroups } from "@/data/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function JsonLd({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const personId = `${siteUrl}/#person`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: dict.hero.greeting,
        alternateName: personalInfo.brand,
        jobTitle: dict.hero.role,
        description: dict.meta.description,
        url: `${siteUrl}/${locale}`,
        email: contactInfo.email,
        telephone: contactInfo.phone,
        address: { "@type": "PostalAddress", addressCountry: personalInfo.countryCode },
        sameAs: socialLinks.filter((link) => link.id !== "channel").map((link) => link.url),
        knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title[locale] },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: personalInfo.brand,
        url: siteUrl,
        inLanguage: locale,
        publisher: { "@id": personId },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the JSON from ever closing the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
