import { BothSides } from "@/components/both-sides";
import { ScrubText } from "@/components/scrub-text";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function About({ dict }: { dict: Dictionary }) {
  const { about, contact } = dict;
  return (
    <section id="about" aria-labelledby="about-title" className="band py-24 lg:py-40">
      <h2 id="about-title" className="display display-xl max-w-[15ch]" data-reveal>
        {about.title}
      </h2>
      <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ScrubText text={about.lead} className="text-[clamp(1.45rem,2.1vw,2.05rem)] leading-[1.32] font-medium" />
          <div className="mt-12" data-reveal>
            <BothSides
              panel={about.panel}
              form={{
                title: contact.title,
                name: contact.fields.name,
                placeholder: contact.placeholders.name,
                types: [contact.types.website, contact.types["telegram-bot"], contact.types.backend],
                submit: contact.submit,
              }}
            />
          </div>
        </div>
        <div>
          {about.chapters.map((chapter) => (
            <article key={chapter.title} className="border-t border-line py-9 lg:py-12" data-reveal>
              <h3 className="display display-md">{chapter.title}</h3>
              <p className="mt-4 max-w-prose text-lg text-muted">{chapter.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
