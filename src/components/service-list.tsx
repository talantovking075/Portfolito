"use client";
import { Plus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cx } from "@/lib/format";
import { PlateLink } from "./plate-link";

export interface ServiceItem {
  id: string;
  title: string;
  problem: string;
  includes: string[];
  receives: string;
  cta: string;
  href: string;
  sketch: ReactNode;
}

interface ServiceListProps {
  items: ServiceItem[];
  labels: { includes: string; solves: string; receives: string };
}

export function ServiceList({ items, labels }: ServiceListProps) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  return (
    <ul className="border-b border-line">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <li key={item.id} className="border-t border-line">
            <h3>
              <button
                type="button"
                id={`service-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`service-${item.id}-panel`}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left lg:py-8"
              >
                <span
                  className={cx(
                    "display display-lg transition-[color,transform] duration-500 ease-out group-hover:translate-x-3",
                    isOpen ? "text-gold-large" : "text-fg",
                  )}
                >
                  {item.title}
                </span>
                <Plus className={cx("size-8 shrink-0 transition-transform duration-500 ease-out lg:size-12", isOpen && "rotate-45")} aria-hidden="true" />
              </button>
            </h3>
            <div id={`service-${item.id}-panel`} role="region" aria-labelledby={`service-${item.id}`} className="fold" data-open={isOpen ? "" : undefined}>
              <div>
                <div className="grid gap-10 pt-2 pb-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:pb-16">
                  <div className="max-lg:order-last max-lg:max-w-xs">{item.sketch}</div>
                  <div className="grid content-start gap-9 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <h4 className="text-sm text-muted">{labels.solves}</h4>
                      <p className="mt-2 max-w-2xl text-2xl leading-snug font-medium text-pretty">{item.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-sm text-muted">{labels.includes}</h4>
                      <ul className="mt-2 space-y-1.5">
                        {item.includes.map((entry) => (
                          <li key={entry}>{entry}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm text-muted">{labels.receives}</h4>
                      <p className="mt-2">{item.receives}</p>
                    </div>
                    <PlateLink href={item.href} className="w-fit">
                      {item.cta}
                    </PlateLink>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
