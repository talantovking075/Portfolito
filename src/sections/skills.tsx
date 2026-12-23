import { LayerStack } from "@/components/layer-stack";
import { skillGroups } from "@/data/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Skills({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { skills } = dict;
  const groupIds = skillGroups.map((group) => `skills-${group.id}`);
  return (
    <section id="skills" aria-labelledby="skills-title" className="band flip py-24 lg:py-36">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <h2 id="skills-title" className="display display-xl" data-reveal>
          {skills.title}
        </h2>
        <p className="max-w-md text-lg text-muted lg:justify-self-end" data-reveal>
          {skills.lead}
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="mx-auto h-[24rem] w-full max-w-sm lg:sticky lg:top-[14vh] lg:h-[70vh] lg:max-w-none lg:self-start">
          <LayerStack groupIds={groupIds} label={skillGroups.map((group) => group.title[locale]).join(", ")} />
        </div>
        <div className="space-y-20 lg:space-y-32">
          {skillGroups.map((group) => (
            <section key={group.id} id={`skills-${group.id}`} aria-labelledby={`skills-${group.id}-title`}>
              <h3 id={`skills-${group.id}-title`} className="display display-lg" data-reveal>
                {group.title[locale]}
              </h3>
              <p className="mt-2 text-lg text-muted" data-reveal>
                {group.description[locale]}
              </p>
              <dl className="mt-7 border-b border-line">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:items-baseline"
                    data-reveal
                  >
                    <dt className="display text-3xl transition-transform duration-500 ease-out group-hover:translate-x-2">{skill.name}</dt>
                    <dd className="text-muted">{skill.note[locale]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
