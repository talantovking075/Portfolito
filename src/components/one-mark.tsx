import { ONE_PATH } from "@/lib/one-shape";

interface OneMarkProps {
  className?: string;
  /** Offset of the emerald back plate, in the shape's own units. */
  depth?: number;
}

/** The two-plate "1": gold in front, emerald behind. Decorative everywhere it appears. */
export function OneMark({ className, depth = 9 }: OneMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 100"
      preserveAspectRatio="none"
      overflow="visible"
      aria-hidden="true"
      focusable="false"
    >
      <path d={ONE_PATH} fill="var(--emerald)" transform={`translate(${depth} ${-depth * 0.6})`} />
      <path d={ONE_PATH} fill="var(--gold)" />
    </svg>
  );
}
