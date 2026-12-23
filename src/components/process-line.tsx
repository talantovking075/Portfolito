"use client";
import { useRef } from "react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/** Four ordered steps on a line that draws itself as you scroll. */
export function ProcessLine({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useScrollProgress(ref, { start: 0.85, end: 0.4 });
  return (
    <ol ref={ref} className="process relative grid gap-10 pl-8 lg:grid-cols-4 lg:gap-8 lg:pt-10 lg:pl-0">
      {steps.map((step, i) => (
        <li key={step.title}>
          <h4 className="display display-md">
            <span className="mr-2 text-[#ffe1a0]">{i + 1}</span>
            {step.title}
          </h4>
          <p className="mt-3 max-w-xs text-white">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
