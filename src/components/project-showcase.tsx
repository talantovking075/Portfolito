"use client";
import { ArrowUpRight } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "@/lib/format";
import { PlateLink } from "./plate-link";

export interface ShowcaseItem {
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  statusLabel: string;
  summary: string;
  href: string;
  deep: string;
  cover: ReactNode;
}

interface ProjectShowcaseProps {
  items: ShowcaseItem[];
  filters: { id: string; label: string }[];
  labels: { all: string; filter: string; view: string };
}

/** Projects as a row of standing slabs: the one under the cursor or focus opens up. */
export function ProjectShowcase({ items, filters, labels }: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<string | null>(null);
  const [active, setActive] = useState(items[0]?.slug);

  const choose = (next: string | null) => {
    setFilter(next);
    const first = items.find((item) => !next || item.category === next);
    setActive(first?.slug);
  };

  return (
    <>
      <div role="group" aria-label={labels.filter} className="mb-7 flex flex-wrap gap-2">
        {[{ id: null, label: labels.all }, ...filters].map((option) => (
          <button
            key={option.id ?? "all"}
            type="button"
            aria-pressed={filter === option.id}
            onClick={() => choose(option.id)}
            className={cx("choice font-medium", filter === option.id && "bg-fg text-bg shadow-none!")}
          >
            {option.label}
          </button>
        ))}
      </div>

      <ul className="slabs">
        {items.map((item, i) => {
          const hidden = !!filter && item.category !== filter;
          return (
            <li
              key={item.slug}
              className="slab text-white"
              style={{ "--i": i, backgroundColor: item.deep } as CSSProperties}
              data-active={active === item.slug && !hidden ? "" : undefined}
              data-hidden={hidden ? "" : undefined}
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
                <PlateLink href={item.href} className="mt-6">
                  {labels.view}
                  <span className="sr-only">: {item.name}</span>
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </PlateLink>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
