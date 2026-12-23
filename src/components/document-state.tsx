"use client";
import { useParams } from "next/navigation";
import { useLayoutEffect } from "react";
import { useSmoothAnchors } from "@/hooks/use-smooth-anchors";
import { applyTheme, savedTheme } from "@/lib/theme";

/**
 * Changing language swaps the root layout, so React replaces <html> and drops
 * what the boot script put on it. This puts it back before the next paint.
 */
export function DocumentState() {
  const { locale } = useParams<{ locale: string }>();
  useSmoothAnchors();
  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
    const theme = savedTheme();
    if (theme) applyTheme(theme);
  }, [locale]);
  return null;
}
