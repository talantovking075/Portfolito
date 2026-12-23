import Image from "next/image";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { cx } from "@/lib/format";

/** Product pictures: phone messages side by side, or wide screens with the first one leading. */
export function ProjectGallery({ gallery: { layout, items }, locale }: { gallery: Project["gallery"]; locale: Locale }) {
  const phones = layout === "phones";
  return (
    <ul className={cx("mt-10 grid gap-x-6 gap-y-10 lg:mt-14", phones ? "sm:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-2")}>
      {items.map(({ src, width, height, alt, caption }, i) => (
        <li key={src.en} className={cx(!phones && i === 0 && "lg:col-span-2")}>
          <figure>
            <Image
              src={src[locale]}
              alt={alt[locale]}
              width={width}
              height={height}
              sizes={phones ? "(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 92vw" : i === 0 ? "94vw" : "(min-width: 1024px) 46vw, 94vw"}
              className={cx("h-auto w-full", !phones && "rounded-xl border border-line")}
            />
            <figcaption className="mt-3 font-medium">{caption[locale]}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
