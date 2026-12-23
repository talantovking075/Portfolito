import Image from "next/image";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";

interface ProjectCoverProps {
  project: Project;
  locale: Locale;
  sizes: string;
  /** Set where the project name already sits beside the picture. */
  decorative?: boolean;
  priority?: boolean;
}

export function ProjectCover({ project: { cover }, locale, sizes, decorative, priority }: ProjectCoverProps) {
  return <Image src={cover.src[locale]} alt={decorative ? "" : cover.alt[locale]} fill sizes={sizes} preload={priority} className="object-cover object-top" />;
}
