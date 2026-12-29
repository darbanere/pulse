// Home's header (spec §4.3): which rows show for a scroll position. The top row (avatar, streak, date pill, sync)
// always stays; the Sleep / Recovery / Strain row joins it once the scores have scrolled away. This decides focus,
// aria and which links take pointer input.

export type HeaderState = "top" | "rings";

/** Marks the bottom of Home's score tiles: past it, the header's own ring row takes over. */
export const HEADER_SENTINEL = "data-header-sentinel";

export function nextHeaderState(passed: boolean): HeaderState {
  return passed ? "rings" : "top";
}
