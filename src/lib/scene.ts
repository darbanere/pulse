// The glass screens' scene (docs/design/glass-home.md): which light the sky has, and how the heroes word a score.
// The scenes' colours are the --scene-* tokens in globals.css.

import { recoveryBand } from "./bands"

export type Scene = "green" | "yellow" | "amber" | "red" | "night" | "day" | "calm" | "none"

/** The yellow band is wide (34-66), so its lower half gets its own light. */
export const AMBER_BELOW = 50

/** Follows the Recovery bands, so the light never contradicts the ring; no score, no colour. */
export function recoveryScene(value: number | null): Scene {
  if (value === null || !Number.isFinite(value)) return "none"
  const band = recoveryBand(value)
  return band === "yellow" && value < AMBER_BELOW ? "amber" : band
}

/** Earlier scored days needed before a mean is called "usual". */
export const USUAL_MIN_DAYS = 7

/** "Lower than your usual 61%". Compares the whole numbers on screen, so the words never contradict them. */
export function usualPhrase(value: number, usual: number) {
  const u = Math.round(usual)
  const diff = Math.round(value) - u
  const size = Math.abs(diff)
  if (size < 5) return `Close to your usual ${u}%`
  return `${size >= 25 ? "Much " : ""}${diff > 0 ? "higher" : "lower"} than your usual ${u}%`.replace(/^./, (c) => c.toUpperCase())
}

/** Strain against its target, in whole percents: "Target 54–62%", "On target", "8% past target". */
export function targetPhrase(value: number, target: readonly [number, number]) {
  const [v, low, high] = [value, ...target].map(Math.round)
  if (v < low) return `Target ${low}–${high}%`
  return v <= high ? "On target" : `${v - high}% past target`
}

/** Where a value sits on a track with the usual one in the middle, 0-100: two and a half spreads reach the ends. */
export function usualMark(value: number, baseline: { mean: number; sd: number }) {
  if (!(baseline.sd > 0)) return 50
  return 50 + Math.max(-1, Math.min(1, (value - baseline.mean) / baseline.sd / 2.5)) * 48
}

/** The points an input moved the score: "13 points down", "1 point up", "No effect". */
export function pointsPhrase(points: number | null): { dir: "up" | "down" | "flat"; text: string } {
  const n = Math.round(points ?? 0)
  if (!n) return { dir: "flat", text: "No effect" }
  const size = Math.abs(n)
  return { dir: n > 0 ? "up" : "down", text: `${size} ${size === 1 ? "point" : "points"} ${n > 0 ? "up" : "down"}` }
}
