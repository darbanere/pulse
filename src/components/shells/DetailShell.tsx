import { Children, cloneElement, isValidElement } from "react"
import { cn } from "@/lib/utils"
import { ConnectionBanner } from "@/components/metrics/ConnectionBanner"
import type { InfoContent } from "./InfoButton"
import { COLLAPSE_HERO } from "@/lib/collapse"
import { CollapsingHeader, type HeaderStats } from "./CollapsingHeader"
import { DateSwitcher, type DateSwitcherProps } from "./DateSwitcher"
import { DetailHeader, type DetailHeaderProps } from "./DetailHeader"
import { CONTENT_COLUMN, LoadingStatus } from "./PageShell"
import { PageEnter } from "./PageEnter"
import { Scene } from "./Scene"
import { SceneSheet } from "./SceneSheet"
import type { Scene as SceneName } from "@/lib/scene"

export type DetailShellProps = {
  title: string
  subtitle?: string
  info?: InfoContent
  /** Overrides the primary screen return target for nested screens. */
  backHref?: string
  /** `placement: "header"` makes the date the header title (Recovery, Strain, Sleep); else the pill sits under the header. */
  dateSwitcher?: DateSwitcherProps
  dismiss?: DetailHeaderProps["dismiss"]
  align?: DetailHeaderProps["align"]
  titleIcon?: React.ReactNode
  action?: React.ReactNode
  /** A score's own sky (docs/design/glass-home.md): its number stands on it, tightly stacked cards follow. Other pages get the calm sky. */
  scene?: SceneName
  /** The hero component. With `collapse`, it must accept `compact` (or forward it to the component inside). */
  hero?: React.ReactNode
  stats?: HeaderStats
  collapse?: boolean
  summary?: React.ReactNode
  insight?: React.ReactNode
  primary?: React.ReactNode
  /** Items may use xl column/row spans to balance the dense two-column layout. */
  secondary?: React.ReactNode[]
  footer?: React.ReactNode
  /** A route's loading.tsx: says "Loading…" to screen readers while the aria-hidden skeleton shows. */
  loading?: boolean
  contained?: boolean
}

export function DetailShell({ title, subtitle, info, backHref, dateSwitcher, dismiss, align, titleIcon, action, scene, hero, stats, collapse, summary, insight, primary, secondary, footer, loading, contained = false }: DetailShellProps) {
  const inHeader = dateSwitcher?.placement === "header"
  const headerProps = { title, subtitle, info, backHref, dismiss, align, titleIcon, action, dateTitle: inHeader ? dateSwitcher : undefined }
  // Render the compact hero on the server so server-component wrappers can accept it too.
  const compact = collapse && isValidElement<{ compact?: boolean }>(hero) ? cloneElement(hero, { compact: true }) : null
  const header = compact ? <CollapsingHeader {...headerProps} compact={compact} stats={stats} /> : <DetailHeader {...headerProps} />
  const scored = scene !== undefined
  const body = (
    <>
      {summary}
      {insight}
      {primary}
      {secondary && secondary.length > 0 && <div className="grid grid-cols-1 gap-3 xl:grid-flow-row-dense xl:grid-cols-2 xl:gap-4">{Children.toArray(secondary)}</div>}
      {footer && (scored ? <div className="mt-5 flex flex-col gap-8">{footer}</div> : footer)}
    </>
  )
  const stack = cn("flex flex-col", scored ? "gap-3 xl:gap-4" : "gap-6 xl:gap-8", contained && "min-h-0 flex-1")
  return (
    <div data-glass="" className={cn("relative isolate", contained && "flex h-full min-h-0 flex-col")}>
      <Scene scene={scene ?? "calm"} />
      {contained ? <div className="shrink-0">{header}</div> : header}
      <PageEnter className={cn(CONTENT_COLUMN, contained && "flex min-h-0 flex-1 flex-col")} aria-busy={loading || undefined}>
        {loading && <LoadingStatus title={title} />}
        <ConnectionBanner className="mb-4 shrink-0 xl:mb-6" />
        {dateSwitcher && !inHeader && (
          <div className="mb-6 flex justify-center">
            <DateSwitcher {...dateSwitcher} placement="header" />
          </div>
        )}
        {scored ? (
          hero
        ) : hero ? (
          // Clip overhanging hero glows at the screen edge to prevent horizontal page growth.
          <div {...(compact ? { [COLLAPSE_HERO]: "" } : {})} className="flex min-w-0 justify-center max-md:-mx-4 max-md:overflow-x-clip max-md:px-4">
            {hero}
          </div>
        ) : null}
        {/* A scored page's sheet starts at the same height as on Home, so the sky does not jump between them. */}
        {hero && !contained ? (
          <SceneSheet className={scored ? "mt-14" : "mt-6"}>
            <div className={stack}>{body}</div>
          </SceneSheet>
        ) : (
          <div className={stack}>{body}</div>
        )}
      </PageEnter>
    </div>
  )
}
