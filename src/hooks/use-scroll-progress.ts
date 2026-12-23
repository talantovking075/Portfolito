"use client";
import { useEffect, type RefObject } from "react";

/**
 * Writes an element's scroll progress (0 → 1) to a CSS custom property.
 * `start` and `end` are the viewport positions, as fractions of its height,
 * that the element's top passes through. Styles do the rest, so scrolling
 * never triggers a React render.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | SVGElement | null>,
  { property = "--p", start = 0.9, end = 0.35 }: { property?: string; start?: number; end?: number } = {},
) {
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = element.getBoundingClientRect().top / vh;
      const progress = Math.min(1, Math.max(0, (start - top) / (start - end)));
      element.style.setProperty(property, progress.toFixed(4));
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        update();
      },
      { rootMargin: "20% 0px" },
    );
    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, property, start, end]);
}
