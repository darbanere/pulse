import { recoveryScene, usualPhrase } from "@/lib/scene"
import { dayHref, trendHref } from "@/lib/url"
import { BehaviorInsights } from "@/components/metrics/BehaviorInsights"
import { InsightCard } from "@/components/metrics/InsightCard"
import { LastSevenDays } from "@/components/metrics/LastSevenDays"
import { ScoreHero } from "@/components/metrics/ScoreHero"
import { ShapedBy } from "@/components/metrics/ShapedBy"
import { HrvStatusCard } from "@/components/metrics/TrainingCards"
import { WeeklyTrends } from "@/components/metrics/WeeklyTrends"
import { DetailShell } from "@/components/shells/DetailShell"
import { getRecovery } from "@/server/queries/recovery"
import { getHrvStatus } from "@/server/queries/training"
import { getWeeklyTrends, type TrendViewKey } from "@/server/queries/trendView"
import { pageDay, type SearchParams } from "../_lib/day"
import { RECOVERY_INFO } from "../_lib/info"

export const metadata = { title: "Recovery", description: "Your Recovery and what shaped it: HRV, resting heart rate, breathing and sleep against the last 30 days." }

/** Weekly Trends: Recovery and HRV as captured (recovery-weekly-trends-*), then the other contributors in row order. */
const WEEKLY: readonly TrendViewKey[] = ["recovery", "hrv", "rhr", "resp", "sleep"]

/** Recovery `/recovery?d=` (spec §7.2, docs/design/glass-home.md): the score, what shaped it, the week, behaviours, trends. */
export default async function RecoveryPage({ searchParams }: PageProps<"/recovery">) {
  const { d, today, ctx } = await pageDay(searchParams as SearchParams, "/recovery")
  const [vm, weekly, hrv] = await Promise.all([getRecovery(d, ctx), getWeeklyTrends(WEEKLY, d, ctx), getHrvStatus(d, ctx)])
  const r = vm.recovery
  // The Recovery week leads the screen as its own card; Weekly Trends keeps the inputs.
  const week = weekly.find((c) => c.key === "recovery")

  return (
    <DetailShell
      title="Recovery"
      info={RECOVERY_INFO}
      dateSwitcher={{ mode: "day", placement: "header", steppers: false }}
      scene={recoveryScene(r.value)}
      hero={<ScoreHero variant="recovery" metric={r} line={r.value !== null && vm.usual !== null ? usualPhrase(r.value, vm.usual) : undefined} />}
      summary={
        <>
          <ShapedBy contributors={vm.contributors} hrefOf={(key) => trendHref(key, { d, today })} />
          {week && <LastSevenDays bars={week.bars} average={week.value} href={trendHref("recovery", { d, today, r: "w" })} />}
        </>
      }
      insight={vm.insight && <InsightCard body={vm.insight} action={{ label: "Explore your recovery insights", href: trendHref("recovery", { d, today }) }} />}
      primary={<BehaviorInsights chips={vm.behaviors} href={dayHref("/journal/insights", d, today)} />}
      secondary={[<HrvStatusCard key="hrv" metric={hrv} className="xl:col-span-2" />]}
      footer={<WeeklyTrends cards={weekly.filter((c) => c !== week)} d={d} today={today} />}
    />
  )
}
