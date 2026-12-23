"use client";
import { useEffect, useRef } from "react";
import { OneMark } from "./one-mark";
import type { OneScene } from "./three/one-scene";

interface NavigatorHints extends Navigator {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
}

/** Weak or data-saving devices keep the flat two-plate mark, which looks finished on its own. */
function canRender3d(): boolean {
  const nav = navigator as NavigatorHints;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 2) return false;
  if (typeof WebGL2RenderingContext === "undefined") return false;

  // Without a GPU the browser draws WebGL on the CPU and the page stutters.
  const probe = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!probe) return false;
  const info = probe.getExtension("WEBGL_debug_renderer_info");
  const gpu = String(probe.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : probe.RENDERER));
  probe.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(gpu);
}

/** The "1" of the hero wordmark: a flat SVG first, then the 3D sculpture over the top. */
export function HeroOne({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !canRender3d()) return;

    let scene: OneScene | null = null;
    let cancelled = false;
    let onScreen = true;
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sync = () => scene?.setRunning(onScreen && !document.hidden);
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      scene?.point((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => scene?.scroll(Math.min(1, window.scrollY / window.innerHeight));
    const onContextLost = () => {
      delete element.dataset.ready;
      scene?.setRunning(false);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = !!entry?.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(() => scene?.resize());

    const start = async () => {
      try {
        const { createOneScene } = await import("./three/one-scene");
        if (cancelled) return;
        const created = await createOneScene(element, { animate, onReady: () => (element.dataset.ready = "") });
        if (cancelled) {
          created.dispose();
          return;
        }
        scene = created;
      } catch {
        return; // No usable WebGL: the flat mark stays.
      }
      visibility.observe(element);
      size.observe(element);
      element.addEventListener("webglcontextlost", onContextLost);
      document.addEventListener("visibilitychange", sync);
      if (!animate) return;
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    };

    // Let the page become interactive before downloading and compiling the scene.
    const timer = window.setTimeout(start, 150);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      visibility.disconnect();
      size.disconnect();
      element.removeEventListener("webglcontextlost", onContextLost);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      delete element.dataset.ready;
      scene?.dispose();
    };
  }, []);

  return (
    <span className="hero-slot" role="img" aria-label={label}>
      <canvas ref={canvas} className="hero-canvas" />
      <OneMark className="hero-one-flat" />
    </span>
  );
}
