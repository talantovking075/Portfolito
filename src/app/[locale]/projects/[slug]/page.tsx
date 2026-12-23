import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { coverDeep } from "@/components/covers/palette";
import { ProjectCover } from "@/components/covers/project-cover";
import { PlateLink } from "@/components/plate-link";
import { getProject, projects, type ProjectCategory } from "@/data/projects";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { fill } from "@/lib/format";
import type { ProjectType } from "@/lib/inquiry";
import { pageMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const inquiryType: Record<ProjectCategory, ProjectType> = {
  telegram: "telegram-bot",
  commerce: "full-stack",
  platform: "full-stack",
  website: "website",
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: fill(getDictionary(locale).meta.projectTitle, { name: project.name }),
    description: project.summary[locale],
  });
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-line py-5 sm:grid-cols-[11rem_1fr]">
      <dt className="text-muted">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { projects: copy } = getDictionary(locale);
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
  const base = `/${locale}`;

  return (
    <article>
      <header
        className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden px-(--gutter) pb-10 text-white lg:min-h-[88svh]"
        style={{ backgroundColor: coverDeep[project.cover] }}
      >
        <div className="project-hero-art absolute inset-x-0 top-0 bottom-32">
          <ProjectCover project={project} locale={locale} alt={fill(copy.coverAlt, { name: project.name })} sizes="100vw" priority />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(to top, ${coverDeep[project.cover]} 22%, transparent 68%), linear-gradient(${coverDeep[project.cover]}, transparent 11rem)` }} />
        <div className="relative">
          <h1 className="display text-[clamp(4.5rem,19vw,19rem)] leading-[0.8]">{project.name}</h1>
          <p className="mt-6 max-w-2xl text-xl text-pretty">{project.summary[locale]}</p>
        </div>
      </header>

      <div className="band py-16 lg:py-28">
        <Link href={`${base}#projects`} className="group inline-flex items-center gap-2 font-medium">
          <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          {copy.back}
        </Link>
        <div className="mt-12 grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <p className="text-[clamp(1.4rem,2vw,1.95rem)] leading-[1.38] font-medium text-pretty">{project.description[locale]}</p>
            {project.status === "details-pending" && <p className="mt-6 text-muted">{copy.statusPendingNote}</p>}
            <div className="mt-10">
              <PlateLink href={`${base}?type=${inquiryType[project.category]}#contact`}>{copy.similar}</PlateLink>
            </div>
          </div>
          <div>
            <dl className="border-b border-line">
              <Fact term={copy.category}>{copy.categories[project.category]}</Fact>
              <Fact term={copy.status}>{copy.statuses[project.status]}</Fact>
              <Fact term={copy.scope}>{project.scope[locale].join(", ")}</Fact>
              <Fact term={copy.stack}>
                {project.technologies.length ? project.technologies.join(", ") : <span className="text-muted">{copy.stackPending}</span>}
              </Fact>
              <Fact term={copy.links}>
                {project.liveUrl || project.githubUrl ? (
                  <span className="flex flex-col items-start gap-2">
                    {[
                      { href: project.liveUrl, label: copy.live },
                      { href: project.githubUrl, label: copy.code },
                    ].map(
                      ({ href, label }) =>
                        href && (
                          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1 font-semibold">
                            {label}
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </a>
                        ),
                    )}
                  </span>
                ) : (
                  <span className="text-muted">{copy.linksPending}</span>
                )}
              </Fact>
            </dl>
            {!project.image && <p className="mt-4 text-sm text-muted">{copy.coverNote}</p>}
          </div>
        </div>
      </div>

      <Link
        href={`${base}/projects/${next.slug}`}
        className="group relative flex min-h-64 items-end justify-between gap-6 overflow-hidden px-(--gutter) py-10 text-white lg:min-h-96"
        style={{ backgroundColor: coverDeep[next.cover] }}
      >
        <span className="absolute inset-0 opacity-45 transition-[opacity,scale] duration-1000 ease-out group-hover:scale-105 group-hover:opacity-80">
          <ProjectCover project={next} locale={locale} sizes="100vw" />
        </span>
        <span className="relative">
          <span className="font-medium">{copy.next}</span>
          <span className="display display-xl block">{next.name}</span>
        </span>
        <ArrowRight className="relative size-12 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-2 lg:size-20" aria-hidden="true" />
      </Link>
    </article>
  );
}
