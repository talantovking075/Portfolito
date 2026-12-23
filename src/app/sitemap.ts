import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { projects } from "@/data/projects";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      priority: path ? 0.6 : 1,
      alternates: { languages: Object.fromEntries(locales.map((item) => [item, `${siteUrl}/${item}${path}`])) },
    })),
  );
}
