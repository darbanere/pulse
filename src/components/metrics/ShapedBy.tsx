import Link from "next/link"
import { cn } from "@/lib/utils"
import { formatValue, spoken } from "@/lib/format"
import { reasonCopy } from "@/lib/reasons"
import { pointsPhrase, usualMark } from "@/lib/scene"
import { SectionShell } from "@/components/shells/SectionShell"
import { SkeletonText } from "@/components/ui/skeleton"
import type { Contributor } from "@/server/queries/types"
import { MetricTags, OpenMark } from "./primitives"

const TITLE = "What shaped it"
const LINE = "text-xs leading-4 font-medium"
const TRACK = "relative block h-2 rounded-full bg-dial-track"

/** One input: its value against the usual one (the tick in the middle), and the points it moved the score. */
function Row({ c, href }: { c: Contributor; href: string }) {
  const value = c.metric.value
  const usual = c.baseline?.mean ?? null
  const fmt = (v: number) => formatValue(c.key === "resp" ? "decimal1" : "int", v)
  const withUnit = (v: number) => (c.unit === "%" ? `${fmt(v)}%` : `${fmt(v)} ${c.unit}`)
  const mark = value !== null && c.baseline ? usualMark(value, c.baseline) : null
  const moved = value === null ? null : pointsPhrase(c.points)
  const usualText = value === null ? reasonCopy(c.metric.reason, c.metric.nightsLeft).long : usual === null ? "Still learning your usual" : `Usually ${withUnit(usual)}`
  const tone = moved?.dir === "up" ? { bar: "bg-optimal", text: "text-optimal-text" } : moved?.dir === "down" ? { bar: "bg-warning", text: "text-warning-text" } : { bar: "bg-foreground/60", text: "text-foreground-secondary" }
  const label = [value === null ? c.label : `${c.label} ${spoken(fmt(value), c.unit)}`, usualText, moved?.text].filter(Boolean).join(", ")
  return (
    <Link href={href} aria-label={label} className="-mx-2 block rounded-xl px-2 py-2.5 transition-[background-color] duration-150 ease-standard outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-foreground/8">
      <span aria-hidden className="block space-y-2">
        <span className="flex items-center gap-2 text-base leading-6 font-semibold">
          <span className="min-w-0 flex-1">{c.label}</span>
          <span className="shrink-0 font-numeric text-lg tabular-nums">{value === null ? "--" : withUnit(value)}</span>
          <OpenMark />
        </span>
        <span className={TRACK}>
          {mark !== null && <span className={cn("absolute inset-y-0", tone.bar)} style={{ left: `${Math.min(mark, 50)}%`, width: `${Math.abs(mark - 50)}%` }} />}
          {mark !== null && <span className="absolute -inset-y-1 left-1/2 -ml-px w-0.5 bg-foreground" />}
          {mark !== null && <span className="absolute -top-1 -ml-2 size-4 rounded-full bg-foreground" style={{ left: `${mark}%` }} />}
        </span>
        <span className={cn(LINE, "flex justify-between gap-3")}>
          <span className="min-w-0 text-foreground-secondary">{usualText}</span>
          {moved && <span className={cn("shrink-0 font-semibold", tone.text)}>{moved.text}</span>}
        </span>
        <MetricTags tags={c.metric.tags} className="justify-start" />
      </span>
    </Link>
  )
}

/** Recovery's inputs, the one that moved the score most first. Every row opens its trend. */
export function ShapedBy({ contributors, hrefOf }: { contributors: Contributor[]; hrefOf: (key: Contributor["key"]) => string }) {
  // Skin temperature is not part of Recovery (Health Monitor shows it).
  const rows = contributors.filter((c) => c.key !== "skinTemp").sort((a, b) => Math.abs(b.points ?? 0) - Math.abs(a.points ?? 0))
  return (
    <SectionShell variant="card" level={2} title={TITLE} info={false}>
      <div className="-my-1">
        {rows.map((c) => (
          <Row key={c.key} c={c} href={hrefOf(c.key)} />
        ))}
      </div>
    </SectionShell>
  )
}

export function ShapedBySkeleton() {
  return (
    <SectionShell variant="card" level={2} title={TITLE} info={false}>
      <div aria-hidden className="-my-1">
        {["Heart rate variability", "Resting heart rate", "Respiratory rate", "Sleep performance"].map((l) => (
          <div key={l} className="space-y-2 py-2.5">
            <span className="flex items-center gap-2 text-base leading-6 font-semibold">
              <span className="min-w-0 flex-1">{l}</span>
              <SkeletonText className="w-14" />
              <span className="size-6 shrink-0 rounded-full bg-muted" />
            </span>
            <span className={TRACK} />
            <SkeletonText className={cn(LINE, "w-28")} />
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
ShapedBy.Skeleton = ShapedBySkeleton
