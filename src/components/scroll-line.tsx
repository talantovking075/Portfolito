"use client";
import { useRef } from "react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/** A line of giant type that slides sideways with the scroll, solid and outlined words in turn. */
export function ScrollLine({ words }: { words: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, { start: 1, end: -0.3 });
  return (
    <div ref={ref} className="scroll-line overflow-hidden py-8" aria-hidden="true">
      <div className="display flex w-max gap-[0.3em] text-[clamp(5rem,15vw,15rem)] leading-[0.8]">
        {words.map((word, i) => (
          <span key={word} className={i % 2 ? "outline-type" : undefined}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
