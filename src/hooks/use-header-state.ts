"use client";
import { useEffect, useState } from "react";

export type HeaderState = "top" | "shown" | "hidden";

/** Header behaviour: clear at the top, out of the way going down, back when scrolling up. */
export function useHeaderState(threshold = 320): HeaderState {
  const [state, setState] = useState<HeaderState>("top");
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 40) setState("top");
      if (y < 40 || Math.abs(y - last) < 8) return;
      setState(y > last && y > threshold ? "hidden" : "shown");
      last = y;
    };
    // The page can already be scrolled here: a reload mid-page, a #link, or a scroll before hydration.
    const start = requestAnimationFrame(() => {
      if (window.scrollY >= 40) setState((now) => (now === "top" ? "shown" : now));
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(start);
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);
  return state;
}
