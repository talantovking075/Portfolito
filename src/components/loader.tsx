"use client";
import { useEffect, useRef } from "react";
import { ONE_PATH } from "@/lib/one-shape";

const MIN_MS = 1100;
const MAX_MS = 2500;

/**
 * First-visit intro. It is only displayed when the boot script (see boot.ts)
 * marks <html data-loading>, so returning visitors, reduced-motion users and
 * browsers without JavaScript never see it. Progress follows real work: the
 * fonts and the window load event.
 */
export function Loader({ label }: { label: string }) {
  const fill = useRef<SVGRectElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.loading !== "active") return;

    let ready = 0;
    const done = () => void (ready += 1);
    void document.fonts.ready.then(done);
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });

    const start = performance.now();
    let shown = 0;
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = now - start;
      const finished = (ready === 2 && elapsed > MIN_MS * 0.6) || elapsed > MAX_MS;
      const target = finished ? 1 : Math.min(0.9, (elapsed / MIN_MS) * 0.6 + ready * 0.15);
      shown += (target - shown) * 0.14;
      if (target - shown < 0.004) shown = target;

      fill.current?.setAttribute("y", String(100 - shown * 100));
      if (count.current) count.current.textContent = String(Math.round(shown * 100));

      if (shown < 1 || elapsed < MIN_MS) {
        frame = requestAnimationFrame(tick);
        return;
      }
      root.dataset.loading = "done";
      try {
        sessionStorage.setItem("t1_intro", "1");
      } catch {
        // Without storage the intro simply plays again next time.
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", done);
      if (root.dataset.loading === "active") root.dataset.loading = "done";
    };
  }, []);

  return (
    <div className="loader" role="status">
      <span className="sr-only">{label}</span>
      <div className="loader-inner flex flex-col items-center gap-9" aria-hidden="true">
        <svg viewBox="-2 -8 58 110" className="h-44 overflow-visible">
          <defs>
            <clipPath id="loader-one">
              <path d={ONE_PATH} />
            </clipPath>
          </defs>
          <path className="loader-one" d={ONE_PATH} fill="#087f5b" style={{ translate: "9px -5.400px" }} />
          <path d={ONE_PATH} fill="#1b201d" />
          <g clipPath="url(#loader-one)">
            <rect ref={fill} x="0" y="100" width="44" height="101" fill="#d4af62" />
          </g>
        </svg>
        <span className="font-display text-2xl font-extrabold tabular-nums">
          <span ref={count}>0</span>
        </span>
      </div>
    </div>
  );
}
