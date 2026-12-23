import Image from "next/image";
import type { ReactNode } from "react";
import type { CoverKind, Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";

/**
 * Poster-style artwork for projects that have no published screenshots yet.
 * Each one draws the idea of its product rather than faking its interface.
 */

const n = (value: number) => Number(value.toFixed(1));

function Chat() {
  const bubble = "M0 0H420A60 60 0 0 1 480 60V320A60 60 0 0 1 420 380H150L60 470V380H0A60 60 0 0 1 -60 320V60A60 60 0 0 1 0 0Z";
  const letter = { fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 380, textAnchor: "middle" } as const;
  return (
    <>
      <rect width="1200" height="900" fill="#f0593a" />
      <circle cx="1010" cy="120" r="330" fill="#ffb627" />
      <g transform="translate(150 60) rotate(-6)">
        <path d={bubble} fill="#fff1e2" />
        <text x="210" y="330" fill="#2a0f1f" style={letter}>A</text>
      </g>
      <g transform="translate(1010 250) scale(-1 1) rotate(-4)">
        <path d={bubble} fill="#2a0f1f" />
        <text x="-210" y="330" fill="#ffb627" transform="scale(-1 1)" style={letter}>Я</text>
      </g>
      <g transform="translate(330 470) rotate(5) scale(.86)">
        <path d={bubble} fill="#0f8a73" />
        <text x="210" y="330" fill="#fff1e2" style={letter}>O‘</text>
      </g>
    </>
  );
}

function Ledger() {
  const heights = [
    [3, 1, 2, 4, 2, 1, 3],
    [1, 4, 3, 1, 5, 2, 1],
    [2, 2, 5, 3, 1, 4, 2],
    [4, 1, 2, 6, 3, 1, 3],
    [1, 3, 1, 2, 4, 3, 1],
    [2, 5, 3, 1, 2, 5, 2],
    [1, 2, 4, 2, 3, 1, 4],
  ];
  const w = 88;
  const h = 48;
  const boxes: ReactNode[] = [];
  heights.forEach((row, r) =>
    row.forEach((count, c) => {
      const x = 600 + (c - r) * w;
      const base = 250 + (c + r) * h;
      const top = base - count * 44;
      const hot = r === 3 && c === 3;
      const [lid, left, right] = hot ? ["#f0cf86", "#d4af62", "#a07c30"] : ["#2fae84", "#0d6e50", "#094a37"];
      boxes.push(
        <g key={`${r}-${c}`}>
          <path d={`M${x} ${top}l${w} ${h}l${-w} ${h}l${-w} ${-h}z`} fill={lid} />
          <path d={`M${x - w} ${top + h}l${w} ${h}V${base + 2 * h}l${-w} ${-h}z`} fill={left} />
          <path d={`M${x + w} ${top + h}l${-w} ${h}V${base + 2 * h}l${w} ${-h}z`} fill={right} />
          {Array.from({ length: count - 1 }, (_, i) => (
            <path key={i} d={`M${x - w} ${top + h + (i + 1) * 44}l${w} ${h}l${w} ${-h}`} fill="none" stroke="#062419" strokeOpacity=".45" strokeWidth="3" />
          ))}
        </g>,
      );
    }),
  );
  return (
    <>
      <rect width="1200" height="900" fill="#0a3a2b" />
      {boxes}
    </>
  );
}

function Drape() {
  const colors = ["#4a0d25", "#7a1638", "#b3264f", "#e2557a", "#f4a3b4", "#e2557a", "#b3264f", "#7a1638"];
  return (
    <>
      <rect width="1200" height="900" fill="#260713" />
      {Array.from({ length: 34 }, (_, i) => {
        const t = i / 33;
        const x = -260 + t * 1500;
        const bend = Math.sin(t * Math.PI * 2.4) * 190;
        const end = Math.cos(t * Math.PI * 1.7) * 240;
        return (
          <path
            key={i}
            d={`M${n(x)} -40C${n(x + 260 + bend)} 220 ${n(x - 210 + bend)} 520 ${n(x + 130 + end)} 960`}
            fill="none"
            stroke={colors[i % colors.length]}
            strokeWidth={n(58 + Math.sin(t * 9) * 26)}
          />
        );
      })}
    </>
  );
}

function Market() {
  const stripes = 9;
  const width = 150;
  return (
    <>
      <rect width="1200" height="900" fill="#1c63d5" />
      <path d="M190 470h820v430H190z" fill="#0a2350" />
      <path d="M250 545h330v300H250zM620 545h330v130H620zM620 715h150v130H620zM800 715h150v130H800z" fill="#1c63d5" />
      <path d="M345 700l145-62-26 134-42-32-22 22-4-38 62-50-78 44z" fill="#fff" />
      <circle cx="695" cy="780" r="34" fill="#ffd257" />
      <path d="M660 640l60-62 46 44 40-28 100 46z" fill="#8db8ff" />
      <path d="M842 812v-50a33 33 0 0 1 66 0v50z" fill="#ff7b54" />
      {Array.from({ length: stripes }, (_, i) => {
        const x = -75 + i * width;
        const top = 600 + (x + width / 2 - 600) * 0.82;
        return (
          <path
            key={i}
            d={`M${n(top - 62)} 90H${n(top + 62)}L${x + width} 400A${width / 2} 78 0 0 1 ${x} 400Z`}
            fill={i % 2 ? "#ffd257" : "#fff"}
          />
        );
      })}
      <path d="M0 400h1200" stroke="#0a2350" strokeOpacity=".16" strokeWidth="10" />
    </>
  );
}

function Stride() {
  const pump =
    "M18 30C40 20 58 34 74 58C104 102 150 128 208 136C246 141 278 148 286 162C288 171 281 175 268 175H198C150 175 118 151 88 113C76 98 64 92 54 95C48 120 47 150 45 178H34C32 132 24 86 14 58C9 44 9 34 18 30Z";
  const steps = ["#dcc7b4", "#cda58d", "#b9685a", "#8f2a33", "#3a0d14"];
  return (
    <>
      <rect width="1200" height="900" fill="#ece2d6" />
      <circle cx="830" cy="330" r="270" fill="#e4572e" />
      {steps.map((color, i) => (
        <g key={color} transform={`translate(${-20 + i * 74} ${40 + i * 62}) rotate(${-14 + i * 3.5}) scale(2.85)`}>
          <path d={pump} fill={color} />
        </g>
      ))}
    </>
  );
}

function Gallery() {
  const scenes: Array<[sky: string, sun: string, hill: string, near: string]> = [
    ["#f7b267", "#fff3d6", "#d1495b", "#5b1a3a"],
    ["#7cc6fe", "#ffffff", "#2a6f97", "#12344d"],
    ["#f2e8cf", "#e76f51", "#6a994e", "#386641"],
    ["#5a4fcf", "#ffd166", "#2b2168", "#150f3d"],
    ["#ff8fab", "#fff0f3", "#c9184a", "#590d22"],
    ["#0b132b", "#e0e6f5", "#1c2541", "#3a506b"],
    ["#90e0c5", "#fefae0", "#2a9d8f", "#134e48"],
    ["#ffd6a5", "#ff6b35", "#a44a3f", "#4a1d1f"],
    ["#caf0f8", "#ffb703", "#0077b6", "#03045e"],
    ["#e5989b", "#ffe5d9", "#6d6875", "#33313b"],
    ["#ffe066", "#f25f5c", "#247ba0", "#123c50"],
    ["#b8c0ff", "#ffffff", "#5e60ce", "#29235c"],
  ];
  return (
    <>
      <rect width="1200" height="900" fill="#0d1020" />
      <g transform="translate(600 450) rotate(-9) translate(-680 -500)">
        {scenes.map(([sky, sun, hill, near], i) => {
          const column = i % 4;
          const x = column * 344;
          const y = Math.floor(i / 4) * 344 + (column % 2 ? -90 : 0);
          return (
            <svg key={sky} x={x} y={y} width="326" height="326" viewBox="0 0 100 100">
              <rect width="100" height="100" rx="4" fill={sky} />
              <circle cx={24 + ((i * 17) % 52)} cy={32 + ((i * 7) % 16)} r={9 + (i % 3) * 3} fill={sun} />
              <path d={`M0 ${66 - (i % 3) * 5}Q${22 + (i % 4) * 5} ${42 + (i % 3) * 4} 52 64T100 56V96a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z`} fill={hill} />
              <path d={`M0 ${84 - (i % 2) * 6}Q34 ${68 + (i % 4) * 3} 62 80T100 ${74 + (i % 3) * 4}V96a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z`} fill={near} />
            </svg>
          );
        })}
      </g>
    </>
  );
}

function Motor() {
  const body =
    "M96 566C110 520 190 500 330 484C430 408 545 366 690 366C832 366 912 414 986 474C1062 484 1112 506 1118 556C1119 578 1108 586 1088 586H1020A92 92 0 0 0 838 586H402A92 92 0 0 0 220 586H122C102 586 93 580 96 566Z";
  return (
    <>
      <rect width="1200" height="900" fill="#0b0707" />
      <circle cx="600" cy="470" r="420" fill="#d7261e" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M0 ${600 + i * i * 2 + i * 9}h1200`} stroke="#0b0707" strokeWidth={5 + i * 2.2} />
      ))}
      <path d={body} fill="#0b0707" />
      <path d="M452 474C520 424 594 402 676 401V474ZM700 401C790 402 850 428 902 474H700Z" fill="#d7261e" />
      <path d="M330 484C520 500 800 498 986 474" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M100 544l74-14-10 24z" fill="#fff" />
      <path d="M1116 536l-70-10 14 24z" fill="#ff6a4d" />
      {[311, 929].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="586" r="76" fill="#0b0707" />
          <circle cx={cx} cy="586" r="48" fill="none" stroke="#fff" strokeWidth="6" />
          {Array.from({ length: 5 }, (_, i) => (
            <path key={i} d={`M${cx} 586v-46`} stroke="#fff" strokeWidth="6" transform={`rotate(${i * 72} ${cx} 586)`} />
          ))}
        </g>
      ))}
    </>
  );
}

const drawings: Record<CoverKind, () => ReactNode> = {
  chat: Chat,
  ledger: Ledger,
  drape: Drape,
  market: Market,
  stride: Stride,
  gallery: Gallery,
  motor: Motor,
};

interface ProjectCoverProps {
  project: Project;
  locale: Locale;
  /** Alternative text for generated artwork. Omit where the project name sits beside it. */
  alt?: string;
  sizes: string;
  priority?: boolean;
}

export function ProjectCover({ project, locale, alt, sizes, priority }: ProjectCoverProps) {
  if (project.image) {
    return (
      <Image src={project.image.src} alt={project.image.alt[locale]} fill sizes={sizes} preload={priority} className="object-cover" />
    );
  }
  const Drawing = drawings[project.cover];
  return (
    <svg
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      focusable="false"
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
    >
      <Drawing />
    </svg>
  );
}
