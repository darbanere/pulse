import { cn } from "@/lib/utils"
import { formatValue } from "@/lib/format"
import type { TrendViewBar } from "@/lib/trend"
import { SectionShell } from "@/components/shells/SectionShell"
import { Skeleton } from "@/components/ui/skeleton"

const TITLE = "Last 7 days"
const PLOT = 72
const weekday = (day: string, weekday: "narrow" | "long") => new Intl.DateTimeFormat("en", { weekday, timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`))

/** A score in percent (Strain can pass 100) over the week ending on the day on screen, that day lit. The card opens the score's trend. */
export function LastSevenDays({ bars, average, href }: { bars: TrendViewBar[]; average: number | null; href: string }) {
  const top = Math.max(100, ...bars.map((b) => b.value ?? 0))
  return (
    <SectionShell
      variant="card"
      level={2}
      title={TITLE}
      info={false}
      href={href}
      aside={average !== null && <span className="text-sm leading-5 font-medium text-foreground-secondary tabular-nums">Average {formatValue("int", average)}%</span>}
    >
      <ul className="grid grid-cols-7 gap-2 pt-1">
        {bars.map((b, i) => {
          const on = i === bars.length - 1
          return (
            <li key={b.to} className="flex flex-col items-center justify-end">
              <span className="sr-only">{`${weekday(b.to, "long")}: ${b.value === null ? "no score" : `${formatValue("int", b.value)} percent`}`}</span>
              <span aria-hidden className={cn("font-numeric text-sm leading-5 font-semibold tabular-nums", b.value === null && "text-foreground-secondary")}>{b.value === null ? "--" : formatValue("int", b.value)}</span>
              {b.value !== null && <span aria-hidden className={cn("mt-1 w-6 rounded-md", on ? "bg-(--scene-accent)" : "bg-foreground/40")} style={{ height: Math.max(4, (b.value / top) * PLOT) }} />}
              <span aria-hidden className={cn("mt-1 text-xs leading-4", on ? "font-bold" : "font-medium text-foreground-secondary")}>{weekday(b.to, "narrow")}</span>
            </li>
          )
        })}
      </ul>
    </SectionShell>
  )
}

export function LastSevenDaysSkeleton() {
  return (
    <SectionShell variant="card" level={2} title={TITLE} info={false}>
      <Skeleton aria-hidden className="mt-1 h-29 rounded-lg bg-muted/60" />
    </SectionShell>
  )
}
LastSevenDays.Skeleton = LastSevenDaysSkeleton
