"use client";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { applyTheme, currentTheme, saveTheme, THEME_EVENT, type Theme } from "@/lib/theme";

const subscribe = (notify: () => void) => {
  window.addEventListener(THEME_EVENT, notify);
  return () => window.removeEventListener(THEME_EVENT, notify);
};

export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const theme = useSyncExternalStore<Theme>(subscribe, currentTheme, () => "dark");

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    saveTheme(next);
    const apply = () => flushSync(() => applyTheme(next));

    const box = event.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty("--tx", `${box.left + box.width / 2}px`);
    document.documentElement.style.setProperty("--ty", `${box.top + box.height / 2}px`);
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
  };

  const label = theme === "dark" ? toLight : toDark;
  return (
    <button type="button" className="key" onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" className="size-5 overflow-visible" aria-hidden="true">
        <mask id="theme-bite">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" />
          <circle
            r="8"
            cy="7"
            fill="#000"
            style={{ cx: theme === "dark" ? 17 : 30, transition: "cx .6s var(--ease)" } as React.CSSProperties}
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask="url(#theme-bite)"
          style={{ r: theme === "dark" ? 9 : 5, transition: "r .6s var(--ease)" } as React.CSSProperties}
        />
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            opacity: theme === "dark" ? 0 : 1,
            transform: theme === "dark" ? "rotate(-60deg) scale(.5)" : "none",
            transformOrigin: "12px 12px",
            transition: "all .6s var(--ease)",
          }}
        >
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M12 1.500v2" transform={`rotate(${i * 45} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
