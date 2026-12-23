import { ProjectCover } from "@/components/project-cover";
import { ProjectShowcase } from "@/components/project-showcase";
import { ScrollLine } from "@/components/scroll-line";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Projects({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { projects: copy } = dict;
  return (
    <section id="projects" aria-labelledby="projects-title" className="band pt-16 pb-24 lg:pt-24 lg:pb-36">
      <div className="mx-[calc(var(--gutter)*-1)]">
        <ScrollLine words={[...projects, ...projects].map((project) => project.name)} />
      </div>
      <div className="mt-14 mb-10 grid gap-6 lg:mt-20 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <h2 id="projects-title" className="display display-xl" data-reveal>
          {copy.title}
        </h2>
        <p className="max-w-md text-lg text-muted lg:justify-self-end" data-reveal>
          {copy.lead}
        </p>
      </div>
      <ProjectShowcase
        labels={{ view: copy.view, newTab: dict.ui.opensInNewTab }}
        items={projects.map((project) => ({
          slug: project.slug,
          name: project.name,
          categoryLabel: copy.categories[project.category],
          statusLabel: copy.statuses[project.status],
          summary: project.summary[locale],
          href: `/${locale}/projects/${project.slug}`,
          live: { href: project.liveUrl, label: copy.open[project.category] },
          deep: project.deep,
          cover: <ProjectCover project={project} locale={locale} decorative sizes="(min-width: 1024px) 84vw, 100vw" />,
        }))}
      />
    </section>
  );
}
