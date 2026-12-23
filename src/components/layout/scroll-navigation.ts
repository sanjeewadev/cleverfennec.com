export type ScrollMode = "top" | "hidden" | "floating";

type ScrollState = {
  mode?: ScrollMode;
  sampleY?: number;
};

// Ignore tiny reversals; Chat 2 can tune these thresholds independently.
const topThreshold = 8;
const directionThreshold = 12;

export function nextScrollState(previous: ScrollState, scrollY: number, maxY: number): ScrollState {
  // Ignore elastic overscroll at either end of the document.
  const y = Math.max(0, Math.min(scrollY, Math.max(0, maxY)));

  if (y <= topThreshold) return { mode: "top", sampleY: y };
  // A restored scroll position should start with usable navigation.
  if (previous.sampleY === undefined) return { mode: "floating", sampleY: y };
  if (Math.abs(y - previous.sampleY) < directionThreshold) return previous;
  return { mode: y > previous.sampleY ? "hidden" : "floating", sampleY: y };
}
