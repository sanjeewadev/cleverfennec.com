export type ScrollMode = "top" | "hidden" | "floating";

type ScrollState = {
  mode?: ScrollMode;
  sampleY?: number;
};

const enterThreshold = 80;
const exitThreshold = 48;

export function nextScrollState(previous: ScrollState, scrollY: number, maxY: number): ScrollState {
  // Clamp elastic overscroll and keep navigation visible in both directions.
  const y = Math.max(0, Math.min(scrollY, Math.max(0, maxY)));
  const threshold = previous.mode === "floating" ? exitThreshold : enterThreshold;
  return { mode: y < threshold ? "top" : "floating", sampleY: y };
}
