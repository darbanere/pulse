import { targetPhrase } from "@/lib/scene"
import { activityHref, chartHref, dayHref, trendHref } from "@/lib/url"
import { IntradayHrChart } from "@/components/charts/IntradayHrChart"
import { ZoneBars } from "@/components/charts/ZoneBars"
import { ActivityCard } from "@/components/metrics/ActivityCard"
import { InsightCard } from "@/components/metrics/InsightCard"
import { KeyStatRow } from "@/components/metrics/KeyStatRow"
import { LastSevenDays } from "@/components/metrics/LastSevenDays"
import { ScoreHero } from "@/components/metrics/ScoreHero"
import { StrainTarget } from "@/components/metrics/StrainTarget"
import { TrainingReadinessCard, TrainingStatusCard } from "@/components/metrics/TrainingCards"
import { DetailShell } from "@/components/shells/DetailShell"
import { EmptyState } from "@/components/shells/EmptyState"
import { SectionShell } from "@/components/shells/SectionShell"
import { Card } from "@/components/ui/card"
import { getGoalsDay } from "@/server/queries/goals"
import { getStrain } from "@/server/queries/strain"
import { getTraining } from "@/server/queries/training"
import { getWeeklyTrends, type TrendViewKey } from "@/server/queries/trendView"
import { getWeeklyPlan } from "@/server/queries/weeklyPlan"
import { WeeklyTrends } from "@/components/metrics/WeeklyTrends"
import { pageDay, type SearchParams } from "../_lib/day"
import { GoalsCard } from "../_lib/Goals"
import { HashScroll } from "../_lib/HashScroll"
import { STRAIN_INFO, STRAIN_TARGET_INFO } from "../_lib/info"
import { hrSeries, statProps, TodayVsLegend } from "../_lib/view"
import { WeeklyPlanCard } from "../_lib/WeeklyPlan"

export const metadata = { title: "Strain", description: "Day Strain, your Strain Target, heart-rate zones, activities, calories burned and workout time." }

/** Weekly Trends in the reference app's order (strain-weekly-trends-*). */
const WEEKLY: readonly TrendViewKey[] = ["strain", "zones13", "zones45", "steps", "calories", "strength"]

/** Strain `/strain?d=` (spec §7.3, docs/design/glass-home.md). */
export default async function StrainPage({ searchParams }: PageProps<"/strain">) {
  const { d, today, timeZone, ctx } = await pageDay(searchParams as SearchParams, "/strain")
  const [vm, weekly, training, goals, plan] = await Promise.all([getStrain(d, ctx), getWeeklyTrends(WEEKLY, d, ctx), getTraining(d, ctx), getGoalsDay(d, ctx), getWeeklyPlan(d, ctx)])
  const s = vm.strain
  const t = vm.target.value
  // The Strain week leads the screen as its own card; Weekly Trends keeps the rest.
  const week = weekly.find((c) => c.key === "strain")

  return (
    <DetailShell
      title="Strain"
      info={STRAIN_INFO}
      dateSwitcher={{ mode: "day", placement: "header", steppers: false }}
      scene={s.value === null ? "none" : "day"}
      hero={<ScoreHero variant="strain" metric={s} line={s.value !== null && t ? targetPhrase(s.value, [t.low, t.high]) : undefined} soFar={vm.soFar && s.value !== null} />}
      summary={
        <>
          <StrainTarget strain={s} target={vm.target} info={STRAIN_TARGET_INFO} />
          {week && <LastSevenDays bars={week.bars} average={week.value} href={trendHref("strain", { d, today, r: "w" })} />}
        </>
      }
      insight={vm.coach && <InsightCard body={vm.coach} action={{ label: "Explore your strain insights", href: trendHref("strain", { d, today }) }} />}
      primary={
        <>
        <SectionShell variant="card" title="Activities" level={2}>
          {vm.activities.length ? (
            <div className="space-y-1.5">
              {vm.activities.map((a) => (
                <ActivityCard key={a.id} name={a.name} kind={a.activityKind} strain={a.strain} start={a.start} end={a.end} distanceKm={a.distanceKm} paceS={a.paceS} href={activityHref(a.id)} timeZone={timeZone} />
              ))}
            </div>
          ) : (
            <EmptyState body="No activities on this day." />
          )}
        </SectionShell>
        <SectionShell id="zones" variant="card" title="Time in zones" level={2}>
          <ZoneBars variant="rows" data={vm.zones} note={vm.zoneNote} emptyCopy={vm.isToday ? "No heart-rate zones yet today." : "No heart-rate zones on this day."} />
        </SectionShell>
          <SectionShell variant="card" title="Heart rate" level={2} action={{ label: "Explore", href: dayHref(chartHref("strain", "day"), d, today) }}>
            <IntradayHrChart data={hrSeries(vm.hr, vm.maxHr)} />
          </SectionShell>
          <Card className="gap-0 px-4 py-1 ring-0">
            <div className="divide-y divide-border">
              {vm.summary.map((k) => (
                <KeyStatRow key={k.key} variant="row" {...statProps(k, { d, today })} />
              ))}
            </div>
            <TodayVsLegend period="prior 30 days" />
          </Card>
          <HashScroll />
        </>
      }
      secondary={[
        <GoalsCard key="goals" vm={goals} today={today} />,
        <WeeklyPlanCard key="plan" vm={plan} today={today} />,
        <TrainingReadinessCard key="readiness" vm={training} />,
        <TrainingStatusCard key="status" status={training.status} />,
      ]}
      footer={<WeeklyTrends cards={weekly.filter((c) => c !== week)} d={d} today={today} />}
    />
  )
}
