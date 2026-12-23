import type { Service } from "@/data/services";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 3, pathLength: 1, "data-draw": "" } as const;
const pop = (d: number) => ({ "data-pop": "", style: { "--d": d } as React.CSSProperties });

const sketches: Record<Service["id"], React.ReactNode> = {
  website: (
    <>
      <rect x="20" y="20" width="360" height="240" rx="10" {...line} />
      <path d="M20 62h360" {...line} />
      <rect x="46" y="88" width="150" height="62" rx="4" fill="var(--gold)" {...pop(0)} />
      <path d="M46 176h130M46 200h96" {...line} />
      <rect x="222" y="88" width="132" height="146" rx="4" fill="var(--emerald)" {...pop(1)} />
      <rect x="288" y="150" width="86" height="160" rx="10" fill="var(--raise)" stroke="currentColor" strokeWidth="3" {...pop(2)} />
      <rect x="300" y="168" width="62" height="50" rx="3" fill="var(--gold)" {...pop(3)} />
      <path d="M300 236h62M300 252h40" {...line} />
    </>
  ),
  "telegram-bot": (
    <>
      <path d="M40 30h190a14 14 0 0 1 14 14v44a14 14 0 0 1-14 14H64l-24 20z" {...line} />
      <path d="M66 58h120M66 78h72" {...line} />
      <path d="M360 136H190a14 14 0 0 0-14 14v44a14 14 0 0 0 14 14h146l24 20z" fill="var(--gold)" {...pop(0)} />
      <path d="M206 172l14 14 28-28" fill="none" stroke="var(--ink)" strokeWidth="6" {...pop(1)} />
      <rect x="40" y="238" width="96" height="50" rx="6" fill="var(--emerald)" {...pop(2)} />
      <rect x="148" y="238" width="96" height="50" rx="6" fill="var(--emerald)" {...pop(3)} />
      <rect x="256" y="238" width="104" height="50" rx="6" {...line} />
    </>
  ),
  backend: (
    <>
      <path d="M94 70h90v90h70M94 250h90v-90M254 160h40" {...line} />
      <rect x="24" y="42" width="72" height="56" rx="6" {...line} />
      <rect x="24" y="222" width="72" height="56" rx="6" {...line} />
      <rect x="150" y="122" width="76" height="76" rx="6" fill="var(--gold)" {...pop(0)} />
      <path d="M172 160h32M188 144v32" stroke="var(--ink)" strokeWidth="6" {...pop(1)} />
      <path d="M292 104v112c0 12 20 20 44 20s44-8 44-20V104z" fill="var(--emerald)" {...pop(2)} />
      <ellipse cx="336" cy="104" rx="44" ry="18" fill="#12a578" {...pop(2)} />
      <path d="M292 142c0 12 20 20 44 20s44-8 44-20M292 180c0 12 20 20 44 20s44-8 44-20" fill="none" stroke="#04231a" strokeWidth="3" {...pop(3)} />
    </>
  ),
  "full-stack": (
    <>
      <path d="M200 196l150 62-150 62L50 258z" {...line} />
      <path d="M200 134l150 62-150 62L50 196z" fill="var(--emerald)" {...pop(1)} />
      <path d="M200 66l150 62-150 62L50 128z" fill="var(--gold)" {...pop(2)} />
      <path d="M50 128v130M350 128v130M200 190v130" {...line} />
    </>
  ),
};

export function ServiceSketch({ id }: { id: Service["id"] }) {
  return (
    <svg viewBox="0 0 400 330" className="sketch h-auto w-full max-w-md" aria-hidden="true">
      {sketches[id]}
    </svg>
  );
}
