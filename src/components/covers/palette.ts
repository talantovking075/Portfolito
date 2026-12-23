import type { CoverKind } from "@/data/projects";

/** The deep tone of each cover: backs its caption, dark enough for white text. */
export const coverDeep: Record<CoverKind, string> = {
  chat: "#2a0f1f",
  ledger: "#062419",
  drape: "#260713",
  market: "#0a2350",
  stride: "#3a0d14",
  gallery: "#0d1020",
  motor: "#0b0707",
};
