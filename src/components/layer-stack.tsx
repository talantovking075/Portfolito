"use client";
import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { ONE_POINTS } from "@/lib/one-shape";

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;
const THICKNESS = 11;
const LIFT = 46;

type Point = readonly [number, number];
// The "1" laid flat and seen from above at an isometric angle.
const project = ([x, y]: Point): Point => [(x - y) * COS, (x + y) * SIN];
const format = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const top = ONE_POINTS.map(project);
const topPoints = format(top);
/** Side walls that face the viewer, painted back to front. */
const walls = top
  .map((a, i) => ({ a, b: top[(i + 1) % top.length]! }))
  .filter(({ a, b }) => a[0] > b[0])
  .sort((p, q) => p.a[1] + p.b[1] - (q.a[1] + q.b[1]))
  .map(({ a, b }) => ({
    points: format([a, b, [b[0], b[1] + THICKNESS], [a[0], a[1] + THICKNESS]]),
    steep: (b[1] - a[1]) / (b[0] - a[0]) > 0,
  }));

const LIT = [
  { lid: "#d4af62", walls: ["#a98536", "#7e6223"] },
  { lid: "#12a578", walls: ["#087f5b", "#055a40"] },
  { lid: "#e8ede9", walls: ["#b3bdb7", "#8a958f"] },
  { lid: "#6f7d76", walls: ["#525d57", "#3c4540"] },
];
const DIM = { lid: "var(--stack-lid)", walls: ["var(--stack-wall)", "var(--stack-edge)"] };

/**
 * The brand numeral pulled apart into the four layers of a product. It opens
 * on scroll, and the layer whose skill group is on screen lights up.
 */
export function LayerStack({ groupIds, label }: { groupIds: string[]; label: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState(0);
  useScrollProgress(svg, { property: "--spread", start: 0.95, end: 0.2 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(groupIds.indexOf(entry.target.id));
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    groupIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [groupIds]);

  return (
    <svg
      ref={svg}
      viewBox={`-90 -6 134 ${76 + THICKNESS + LIFT * 3}`}
      role="img"
      aria-label={label}
      className="stack h-full w-full overflow-visible"
    >
      <g transform={`translate(0 ${LIFT * 3})`}>
        {[...groupIds.keys()].reverse().map((index) => {
          const tone = index === active ? LIT[index]! : DIM;
          return (
            <g key={index} className="stack-layer" style={{ "--lift": (3 - index) * LIFT } as React.CSSProperties}>
              {walls.map((wall, i) => (
                <polygon key={i} points={wall.points} style={{ fill: tone.walls[wall.steep ? 1 : 0] }} />
              ))}
              <polygon points={topPoints} style={{ fill: tone.lid }} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
