export type ScrollMode = "top" | "hidden" | "floating";

type ScrollState = {
  mode?: ScrollMode;
  sampleY?: number;
};

const topThreshold = 8;

export function nextScrollState(_previous: ScrollState, scrollY: number, maxY: number): ScrollState {
  // Clamp elastic overscroll and keep navigation visible in both directions.
  const y = Math.max(0, Math.min(scrollY, Math.max(0, maxY)));
  return { mode: y <= topThreshold ? "top" : "floating", sampleY: y };
}
