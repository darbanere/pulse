import type { Scene as SceneName } from "@/lib/scene"

/**
 * The full-bleed sky behind a page (docs/design/glass-home.md): a sun over three ridges, lit by the page's score. It scrolls with
 * the page behind the hero, so text below it always stands on the flat tint. `data-scene` is what globals.css reads to
 * set the --scene-* colours, the page ground and the browser bar. Decorative: the score is in the hero.
 */
export function Scene({ scene }: { scene: SceneName }) {
  return (
    <div aria-hidden data-scene={scene} className="pointer-events-none absolute inset-x-0 top-0 -z-1 h-[calc(var(--inset-top)+600px)] overflow-hidden bg-(image:--scene-sky) mask-b-from-[calc(100%-160px)] md:-left-[112px] xl:-left-[256px]">
      {scene !== "none" && scene !== "calm" && (
        <div className="absolute top-[calc(var(--inset-top)+var(--scene-sun-y))] left-[82%] size-[320px] -translate-1/2 rounded-full bg-(image:--scene-glow)">
          <div className="absolute top-1/2 left-1/2 size-[42px] -translate-1/2 rounded-full bg-(--scene-sun)" />
        </div>
      )}
      {/* Stretched to the width on purpose: ridges have no proportions to keep. Calm pages start with cards, so no ridges behind them. */}
      {scene !== "calm" && <svg viewBox="0 0 390 400" preserveAspectRatio="none" className="absolute inset-x-0 top-[calc(var(--inset-top)+240px)] h-[400px] w-full">
        <path fill="var(--scene-ridge-1)" d="M0 72C40 40 84 30 128 50S206 92 250 52 330 6 390 30V400H0Z" />
        <path fill="var(--scene-ridge-2)" d="M0 120C52 92 96 102 140 124S236 140 282 102 350 72 390 84V400H0Z" />
        <path fill="var(--scene-ridge-3)" d="M0 186C60 162 120 170 176 192S300 200 390 152V400H0Z" />
      </svg>}
    </div>
  )
}
