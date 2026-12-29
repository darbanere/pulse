import { cn } from "@/lib/utils"
import { formatValue } from "@/lib/format"
import { reasonCopy } from "@/lib/reasons"
import type { InfoContent } from "@/components/shells/InfoButton"
import { SectionShell } from "@/components/shells/SectionShell"
import { SkeletonText } from "@/components/ui/skeleton"
import type { StrainVM } from "@/server/queries/types"
import { MetricTags } from "./primitives"

const TRACK = "relative mx-0.5 block h-2 rounded-full bg-dial-track"
const LINE = "text-sm leading-5 font-medium text-foreground-secondary"

/** Today's Strain on a track with the target range marked: how far there is to go, or how far past. */
export function StrainTarget({ strain, target, info }: { strain: StrainVM["strain"]; target: StrainVM["target"]; info: InfoContent }) {
  const t = target.value
  const v = strain.value
  // Strain can pass 100: the track grows, so the marks keep their places against each other.
  const top = Math.max(100, v ?? 0, t?.high ?? 0)
  const at = (n: number) => `${(Math.max(0, n) / top) * 100}%`
  const range = t && `${formatValue("int", t.low)}–${formatValue("int", t.high)}%`
  const [n, low, high] = [v ?? 0, t?.low ?? 0, t?.high ?? 0].map(Math.round)
  const line = !t ? reasonCopy(target.reason, target.nightsLeft).long : v === null ? "No Strain to compare yet" : n < low ? `${low - n}% to go until your target` : n <= high ? "Inside your target" : `${n - high}% past your target`
  return (
    <SectionShell variant="card" level={2} title="Strain Target" info={info}>
      <p className="font-numeric text-[28px] leading-8 font-semibold tabular-nums">
        <span aria-hidden>{range ?? "--"}</span>
        <span className="sr-only">{t ? `${formatValue("int", t.low)} to ${formatValue("int", t.high)} percent` : "No target"}</span>
      </p>
      <span aria-hidden className={cn(TRACK, "my-3")}>
        {t && <span className="absolute -inset-y-1 rounded-sm bg-foreground/25" style={{ left: at(t.low), width: at(t.high - t.low) }} />}
        {v !== null && <span className="absolute inset-y-0 left-0 rounded-full bg-(--scene-accent)" style={{ width: at(v) }} />}
        {t && [t.low, t.high].map((x, i) => <span key={i} className="absolute -inset-y-1 -ml-px w-0.5 bg-foreground" style={{ left: at(x) }} />)}
      </span>
      <p className={LINE}>{line}</p>
      {t?.estimate && <MetricTags extra={["estimate"]} className="mt-2 justify-start" />}
    </SectionShell>
  )
}

export function StrainTargetSkeleton() {
  return (
    <SectionShell variant="card" level={2} title="Strain Target" info={false}>
      <div aria-hidden>
        <SkeletonText className="w-24 font-numeric text-[28px] leading-8" />
        <span className={cn(TRACK, "my-3")} />
        <SkeletonText className={cn(LINE, "w-44")} />
      </div>
    </SectionShell>
  )
}
StrainTarget.Skeleton = StrainTargetSkeleton
