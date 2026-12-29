import Link from "next/link"
import { cn } from "@/lib/utils"
import { dialAriaLabel, formatValue } from "@/lib/format"
import { reasonCopy, type Metric } from "@/lib/reasons"
import { MetricState } from "@/components/shells/MetricState"
import { CARD_LINK } from "@/components/shells/SectionShell"
import { SkeletonText } from "@/components/ui/skeleton"
import { CAPTION, OpenMark } from "./primitives"

const pct = (n: number) => `${Math.max(0, Math.min(100, n))}%`

export type ScoreTileProps = {
  variant: "sleep" | "strain"
  /** `undefined` while loading. */
  metric: Metric<number> | undefined
  href: string
  /** One short line under the bar: "7:05 of 8:45 needed", "Target 54–62%". */
  caption?: string
  target?: readonly [number, number] | null
  soFar?: boolean
}

/** A second-level score on Home's glass: number, bar, one line. The whole tile opens the score's page. */
export function ScoreTile({ variant, metric, href, caption, target, soFar }: ScoreTileProps) {
  const name = variant === "sleep" ? "Sleep" : "Strain"
  const value = metric?.value ?? null
  const reason = metric && value === null ? reasonCopy(metric.reason, metric.nightsLeft) : null
  const aria = dialAriaLabel({
    variant,
    label: name,
    value,
    valueText: value === null ? undefined : formatValue("int", value),
    unit: "%",
    provisional: metric?.provisional,
    reasonText: reason?.long,
    target,
    soFar,
  })
  const body = (
    <span aria-hidden className="flex flex-1 flex-col">
      <span className="flex h-6 items-center justify-between gap-2 text-sm leading-5 font-semibold">
        {name}
        <OpenMark />
      </span>
      <MetricState
        metric={metric}
        skeleton={
          <>
            <SkeletonText className="mt-1 mb-2 w-[3ch] font-numeric text-[40px] leading-10" />
            <span className="h-2 rounded-full bg-dial-track" />
            <SkeletonText className="mt-2 w-24 text-sm leading-5" />
          </>
        }
        renderReason={() => (
          <>
            <span className="mt-1 mb-2 font-numeric text-[40px] leading-10 font-semibold text-foreground-secondary">--</span>
            <span className="h-2 rounded-full bg-dial-track" />
            <span className={cn(CAPTION, "mt-2 text-pretty")}>{reason?.short}</span>
          </>
        )}
      >
        {(v) => (
          <>
            <span className="mt-1 mb-2 font-numeric text-[40px] leading-10 font-semibold tracking-[-0.02em] tabular-nums">
              {formatValue("int", v)}
              <span className="ml-1 text-xl leading-6 tracking-normal">%</span>
            </span>
            <span className="relative block h-2 rounded-full bg-dial-track">
              <span className={cn("absolute inset-y-0 left-0 rounded-full", variant === "strain" ? "bg-(--scene-accent)" : "bg-foreground")} style={{ width: pct(v) }} />
              {target?.map((t, i) => <span key={i} className="absolute -inset-y-1 -ml-px w-0.5 bg-foreground" style={{ left: pct(t) }} />)}
            </span>
            <span className="mt-2 min-h-5 text-sm leading-5 font-medium text-pretty text-foreground-secondary">{caption}</span>
          </>
        )}
      </MetricState>
    </span>
  )
  const card = "flex min-w-0 p-4"
  if (!metric) return <div className={cn(CARD_LINK, card)}>{body}</div>
  return (
    <Link href={href} aria-label={`${aria}. Open ${name} details`} className={cn(CARD_LINK, card)}>
      {body}
    </Link>
  )
}
