import Link from "next/link"
import { BAND_WORD, recoveryBand } from "@/lib/bands"
import { dialAriaLabel, formatValue } from "@/lib/format"
import { reasonCopy, type Metric } from "@/lib/reasons"
import { MetricState } from "@/components/shells/MetricState"
import { SkeletonText } from "@/components/ui/skeleton"
import { ReasonPlaceholder } from "./ReasonPlaceholder"
import { MetricTags, OpenMark } from "./primitives"

const NUMBER = "font-numeric text-[72px] leading-[72px] font-semibold tracking-[-0.03em] tabular-nums"
const PILL = "mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-scene-tint/50 bg-linear-to-b from-card-top to-card pr-2 pl-4 text-sm leading-5 font-semibold shadow-card backdrop-blur-[28px]"

const NAME = { recovery: "Recovery", sleep: "Sleep", strain: "Strain" } as const

export type ScoreHeroProps = {
  variant: "recovery" | "sleep" | "strain"
  /** `undefined` while loading. */
  metric: Metric<number> | undefined
  /** One line under the number: "Lower than your usual 61%". */
  line?: string
  /** Home: the whole block opens the score's page, and a pill says so. Left out on that page itself. */
  href?: string
  /** With no score, replaces the reason line (a phone-only day explains itself in a dialog). */
  note?: React.ReactNode
  /** Strain today: the day is not over, so a "So far" tag stands by the number. */
  soFar?: boolean
}

/** A glass screen's lead number, straight on the scene. */
export function ScoreHero({ variant, metric, line, href, note, soFar }: ScoreHeroProps) {
  const name = NAME[variant]
  const value = metric?.value ?? null
  const label = dialAriaLabel({
    variant,
    label: name,
    value,
    valueText: value === null ? undefined : formatValue("int", value),
    unit: "%",
    provisional: metric?.provisional,
    soFar,
    reasonText: value === null && metric ? reasonCopy(metric.reason, metric.nightsLeft)?.long : undefined,
    bandWord: value === null || variant !== "recovery" ? undefined : BAND_WORD[recoveryBand(value)],
  })
  return (
    <div className="relative">
      {metric && href && (
        <Link
          href={href}
          aria-label={`${label}. Open ${name} details`}
          className="peer absolute -inset-x-2 inset-y-0 z-1 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      )}
      {metric && !href && <p className="sr-only">{line ? `${label}. ${line}` : label}</p>}
      <div className="transition-opacity duration-150 ease-standard peer-active:opacity-70">
        <p aria-hidden className="text-base leading-6 font-semibold">{name}</p>
        <div className="mt-2">
          <MetricState
            metric={metric}
            skeleton={
              <div aria-hidden>
                <SkeletonText className={`${NUMBER} w-[2ch]`} />
                <SkeletonText className="w-52 text-base leading-6" />
              </div>
            }
            renderReason={() => (
              <>
                <p aria-hidden className={`${NUMBER} text-foreground-secondary`}>--</p>
                <div className="relative z-2 flex min-h-6 items-center">{note ?? <ReasonPlaceholder reason={metric?.reason ?? "no_data"} nightsLeft={metric?.nightsLeft} size="sm" />}</div>
              </>
            )}
          >
            {(v, meta) => (
              <>
                <div className="flex items-center gap-3">
                  <p aria-hidden className={NUMBER}>
                    {formatValue("int", v)}
                    <span className="ml-1.5 text-[28px] leading-8 tracking-normal">%</span>
                  </p>
                  <MetricTags provisional={meta.provisional} tags={meta.tags} extra={soFar ? ["so_far"] : undefined} className="relative z-2 justify-start" />
                </div>
                <p aria-hidden className="min-h-6 text-base leading-6 font-medium">{line}</p>
              </>
            )}
          </MetricState>
        </div>
        {href && (
          <span aria-hidden className={PILL}>
            {metric && value === null ? `Open ${name}` : "See what shaped it"}
            <OpenMark />
          </span>
        )}
      </div>
    </div>
  )
}
