"use client";
import { MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";

interface BothSidesProps {
  panel: Dictionary["about"]["panel"];
  form: { title: string; name: string; placeholder: string; types: string[]; submit: string };
}

const CODE: string[][] = [
  ["POST /api/inquiry", "Content-Type: application/json"],
  ["name: z.string().trim()", "  .min(2).max(80)"],
  ['projectType: z.enum([', '  "website", "telegram-bot", …])'],
  ["await sendInquiry(inquiry)", "// api.telegram.org → 200 OK"],
];

/**
 * An interface and the code behind it, sharing one frame. A native range
 * input covers the panel, so mouse, touch and arrow keys all work.
 */
export function BothSides({ panel, form }: BothSidesProps) {
  const root = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(62);
  const touched = useRef(false);

  // Until someone takes over, scrolling opens the panel a little.
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      if (touched.current) return;
      const { top, height } = element.getBoundingClientRect();
      const centre = (top + height / 2) / window.innerHeight;
      if (centre < -0.2 || centre > 1.2) return;
      setValue(Math.round(Math.min(88, Math.max(34, centre * 88))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const rows = "grid h-full grid-rows-[1fr_1.1fr_1.3fr_1fr] items-center px-6 py-7 sm:px-10 sm:py-9";
  return (
    <figure>
      <div ref={root} className="sides h-[27rem] sm:h-[30rem]" style={{ "--x": value } as React.CSSProperties}>
        <div className="absolute inset-0 bg-[#04231a] text-[#bfe9da]" aria-hidden="true">
          <div className={rows}>
            {CODE.map((lines, row) => (
              <pre key={row} className="justify-self-end text-right font-mono text-[0.72rem] leading-relaxed sm:text-sm">
                <span className="text-gold">{lines[0]}</span>
                {"\n"}
                {lines[1]}
              </pre>
            ))}
          </div>
        </div>

        <div className="sides-front absolute inset-0 bg-white text-ink" aria-hidden="true">
          <div className={rows}>
            <span className="display text-4xl sm:text-5xl">{form.title}</span>
            <span className="max-w-sm">
              <span className="block text-sm font-semibold">{form.name}</span>
              <span className="mt-1 block border-b-[1.5px] border-ink/40 py-2 text-lg text-[#56605a]">{form.placeholder}</span>
            </span>
            <span className="flex max-w-md flex-wrap gap-2">
              {form.types.map((type, i) => (
                <span key={type} className={`rounded-key px-3.5 py-2 text-sm ${i === 1 ? "bg-gold" : "shadow-[inset_0_0_0_1.5px_rgb(9_11_10/.28)]"}`}>
                  {type}
                </span>
              ))}
            </span>
            <span className="w-fit rounded-key bg-ink px-6 py-3.5 font-semibold text-white">{form.submit}</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={value}
          aria-label={panel.slider}
          aria-valuetext={`${panel.front}: ${value}%`}
          onChange={(event) => {
            touched.current = true;
            setValue(Number(event.target.value));
          }}
        />
        <div className="sides-handle pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-gold" aria-hidden="true">
          <span className="absolute top-1/2 left-1/2 grid h-14 w-9 -translate-1/2 place-items-center rounded-key bg-gold text-ink">
            <MoveHorizontal className="size-5" />
          </span>
        </div>
      </div>
      <figcaption className="mt-4 max-w-prose text-sm text-muted">{panel.caption}</figcaption>
    </figure>
  );
}
