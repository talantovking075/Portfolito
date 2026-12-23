"use client";
import { ArrowUpRight } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { PlateLink } from "./plate-link";

export interface ShowcaseItem {
  slug: string;
  name: string;
  categoryLabel: string;
  statusLabel: string;
  summary: string;
  href: string;
  live: { href: string; label: string };
  deep: string;
  cover: ReactNode;
}

interface ProjectShowcaseProps {
  items: ShowcaseItem[];
  labels: { view: string; newTab: string };
}

/** Projects as a row of standing slabs: the one under the cursor or focus opens up. */
export function ProjectShowcase({ items, labels }: ProjectShowcaseProps) {
  const [active, setActive] = useState(items[0]?.slug);

  return (
      <ul className="slabs">
        {items.map((item, i) => (
            <li
              key={item.slug}
              className="slab text-white"
              style={{ "--i": i, backgroundColor: item.deep } as CSSProperties}
              data-active={active === item.slug ? "" : undefined}
              onPointerMove={(event) => {
                // Scrolling can slide a slab under a resting cursor; only real movement counts.
                if (event.pointerType === "mouse" && (event.movementX || event.movementY)) setActive(item.slug);
              }}
              onFocusCapture={() => setActive(item.slug)}
              onClick={() => setActive(item.slug)}
            >
              <div className="slab-art max-lg:relative max-lg:h-[min(42svh,22rem)]">{item.cover}</div>
              <span className="slab-spine display absolute bottom-6 left-1/2 -translate-x-1/2 text-4xl whitespace-nowrap" aria-hidden="true">
                {item.name}
              </span>
              <div
                className="slab-info p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:min-w-[34rem] lg:p-9 lg:pt-32"
                style={{ backgroundImage: `linear-gradient(to top, ${item.deep} 60%, transparent)` }}
              >
                <p className="flex flex-wrap gap-x-4 text-sm font-medium text-white/80">
                  <span>{item.categoryLabel}</span>
                  <span className="text-gold">{item.statusLabel}</span>
                </p>
                <h3 className="display mt-2 text-6xl lg:text-8xl">{item.name}</h3>
                <p className="mt-3 max-w-md text-pretty text-white/90">{item.summary}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <PlateLink href={item.href}>
                    {labels.view}
                    <span className="sr-only">: {item.name}</span>
                  </PlateLink>
                  <a href={item.live.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 font-semibold underline decoration-white/45 underline-offset-4 hover:decoration-white">
                    {item.live.label}
                    <span className="sr-only">
                      : {item.name} ({labels.newTab})
                    </span>
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </li>
        ))}
      </ul>
  );
}
