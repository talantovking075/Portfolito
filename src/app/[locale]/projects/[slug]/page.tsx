import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { PlateLink } from "@/components/plate-link";
import { ProjectCover } from "@/components/project-cover";
import { ProjectGallery } from "@/components/project-gallery";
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
  platform: "full-stack",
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

  const { projects: copy, ui } = getDictionary(locale);
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
  const base = `/${locale}`;

  return (
    <article>
      <header
        className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden px-(--gutter) pb-10 text-white lg:min-h-[88svh]"
        style={{ backgroundColor: project.deep }}
      >
        <div className="project-hero-art absolute inset-x-0 top-0 bottom-32">
          <ProjectCover project={project} locale={locale} sizes="100vw" priority />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(to top, ${project.deep} 22%, transparent 68%), linear-gradient(${project.deep}, transparent 11rem)` }} />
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
            <div className="mt-10">
              <PlateLink href={`${base}?type=${inquiryType[project.category]}#contact`}>{copy.similar}</PlateLink>
            </div>
          </div>
          <div>
            <dl className="border-b border-line">
              <Fact term={copy.category}>{copy.categories[project.category]}</Fact>
              <Fact term={copy.status}>{copy.statuses[project.status]}</Fact>
              <Fact term={copy.stack}>{project.technologies.join(", ")}</Fact>
              <Fact term={copy.features}>
                <ul className="grid gap-1.5">
                  {project.features[locale].map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </Fact>
            </dl>
          </div>
        </div>
      </div>

      <section aria-labelledby="proof-title" className="band flip bg-bg py-16 text-fg lg:py-28">
        <h2 id="proof-title" className="display text-6xl lg:text-8xl">
          {copy.proof}
        </h2>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <ul className="border-b border-line">
            {[
              { href: project.liveUrl, label: copy.open[project.category] },
              { href: project.githubUrl, label: copy.code },
            ].map(({ href, label }) => (
              <li key={href} className="border-t border-line">
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 py-6">
                  <span className="min-w-0">
                    <span className="block text-xl font-semibold">
                      {label}
                      <span className="sr-only"> ({ui.opensInNewTab})</span>
                    </span>
                    <span className="block break-words text-muted">{href.replace("https://", "")}</span>
                  </span>
                  <ArrowUpRight className="size-7 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <dl className="grid grid-cols-2 gap-8">
            {project.proof.map(({ value, label }) => (
              <div key={value} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-muted">{label[locale]}</dt>
                <dd className="display text-8xl lg:text-9xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <h2 className="display mt-20 text-6xl lg:mt-32 lg:text-8xl">{copy.gallery}</h2>
        <p className="mt-4 max-w-2xl text-muted">{project.gallery.note[locale]}</p>
        <ProjectGallery gallery={project.gallery} locale={locale} />
      </section>

      <Link
        href={`${base}/projects/${next.slug}`}
        className="group relative flex min-h-64 items-end justify-between gap-6 overflow-hidden px-(--gutter) py-10 text-white lg:min-h-96"
        style={{ backgroundColor: next.deep }}
      >
        <span className="absolute inset-0 opacity-45 transition-[opacity,scale] duration-1000 ease-out group-hover:scale-105 group-hover:opacity-80">
          <ProjectCover project={next} locale={locale} decorative sizes="100vw" />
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
