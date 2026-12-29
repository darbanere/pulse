// Scroll-linked collapse (spec §4.3, docs/design/sticky.md): progress along a collapse distance.

export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n)

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** 0 until `scroll` reaches `start`, 1 from `end`, linear between. */
export function collapseProgress(scroll: number, start: number, end: number) {
  if (end <= start) return scroll >= end ? 1 : 0
  return clamp01((scroll - start) / (end - start))
}

/** Marks the hero wrapper in DetailShell's body, the element a CollapsingHeader watches. */
export const COLLAPSE_HERO = "data-collapse-hero"
