/**
 * The numeral "1" from T1lantov, drawn as a monolith. Logo, loader, hero
 * sculpture and skills diagram all use these same points.
 * Coordinates are a 44 × 100 box with y pointing down.
 */
export const ONE_WIDTH = 44;
export const ONE_HEIGHT = 100;
export const ONE_POINTS: ReadonlyArray<readonly [number, number]> = [
  [44, 0],
  [44, 100],
  [20, 100],
  [20, 29],
  [0, 38],
  [0, 15],
  [24, 0],
];
export const ONE_PATH = `M${ONE_POINTS.map((p) => p.join(" ")).join("L")}Z`;
