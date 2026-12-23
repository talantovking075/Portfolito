import { ContactLinks } from "@/components/contact-links";
import { InquiryForm } from "@/components/inquiry-form";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Contact({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { contact, invite, ui } = dict;
  return (
    <section id="contact" aria-labelledby="contact-title" className="band py-24 lg:py-36">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div className="flex flex-col gap-12 lg:justify-between">
          <div>
            <h2 id="contact-title" className="display display-xl max-w-[6ch]" data-reveal>
              {contact.title}
            </h2>
            <p className="mt-6 max-w-sm text-lg text-muted" data-reveal>
              {contact.lead}
            </p>
          </div>
          <div className="max-lg:hidden">
            <h3 className="mb-4 font-semibold">{contact.directTitle}</h3>
            <ContactLinks ui={ui} variant="list" />
          </div>
        </div>
        <InquiryForm locale={locale} copy={contact} telegramCta={invite.ctaTelegram} />
        <div className="lg:hidden">
          <h3 className="mb-4 font-semibold">{contact.directTitle}</h3>
          <ContactLinks ui={ui} variant="list" />
        </div>
      </div>
    </section>
  );
}
