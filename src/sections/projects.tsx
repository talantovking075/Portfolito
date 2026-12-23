import { coverDeep } from "@/components/covers/palette";
import { ProjectCover } from "@/components/covers/project-cover";
import { ProjectShowcase } from "@/components/project-showcase";
import { ScrollLine } from "@/components/scroll-line";
import { projectCategories, projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Projects({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { projects: copy } = dict;
  const used = projectCategories.filter((category) => projects.some((project) => project.category === category));
  return (
    <section id="projects" aria-labelledby="projects-title" className="band pt-16 pb-24 lg:pt-24 lg:pb-36">
      <div className="mx-[calc(var(--gutter)*-1)]">
        <ScrollLine words={projects.map((project) => project.name)} />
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
        filters={used.map((id) => ({ id, label: copy.categories[id] }))}
        labels={{ all: copy.all, filter: copy.filterLabel, view: copy.view }}
        items={projects.map((project) => ({
          slug: project.slug,
          name: project.name,
          category: project.category,
          categoryLabel: copy.categories[project.category],
          statusLabel: copy.statuses[project.status],
          summary: project.summary[locale],
          href: `/${locale}/projects/${project.slug}`,
          deep: coverDeep[project.cover],
          cover: <ProjectCover project={project} locale={locale} sizes="(min-width: 1024px) 62vw, 100vw" />,
        }))}
      />
    </section>
  );
}
