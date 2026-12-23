"use client";
import { useEffect } from "react";

/**
 * Smooth scrolling for in-page links only. Applied globally in CSS it would also
 * animate keyboard focus, and an unfinished animation carries into the next page.
 */
export function useSmoothAnchors() {
  useEffect(() => {
    let timer = 0;
    const stop = () => {
      window.clearTimeout(timer);
      delete document.documentElement.dataset.smooth;
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link?.hash || link.pathname !== window.location.pathname) return;
      document.documentElement.dataset.smooth = "";
      window.clearTimeout(timer);
      timer = window.setTimeout(stop, 1500);
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("scrollend", stop);
    return () => {
      stop();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("scrollend", stop);
    };
  }, []);
}
