"use client";
import { Fragment, useRef, type CSSProperties } from "react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

interface ScrubTextProps {
  text: string;
  as?: "p" | "h2";
  id?: string;
  className?: string;
}

/** Text whose words fill in one after another as it scrolls through the viewport. */
export function ScrubText({ text, as: Tag = "p", id, className = "" }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  useScrollProgress(ref, { start: 0.88, end: 0.3 });
  const words = text.split(" ");
  return (
    <Tag ref={ref} id={id} className={`scrub ${className}`} style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span style={{ "--i": i } as CSSProperties}>{word}</span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
