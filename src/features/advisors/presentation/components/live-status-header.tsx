import { Activity, RefreshCw } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

import type { AdvisorLiveConnectionStatus } from "../types/advisor-view"

type LiveStatusHeaderProps = {
  label?: string
  title?: string
  description?: string
  connectionStatus?: AdvisorLiveConnectionStatus
  refreshIntervalLabel?: string
  generatedAt?: string
  isRefreshing?: boolean
}

const CONNECTION_COPY: Record<
  AdvisorLiveConnectionStatus,
  { badge: string; isLive: boolean; detail: string }
> = {
  live: { badge: "Live", isLive: true, detail: "Updated just now" },
  updating: { badge: "Updating…", isLive: true, detail: "Updating availability…" },
  delayed: { badge: "Update delayed", isLive: true, detail: "Showing the latest available update" },
  connecting: { badge: "Connecting…", isLive: false, detail: "Connecting to advisor network" },
  unavailable: { badge: "Unavailable", isLive: false, detail: "Advisor availability unavailable" },
}

export function LiveStatusHeader({
  label = "LIVE ADVISOR NETWORK",
  title = "Advisor availability",
  description = "See who is available and connect instantly by call or chat.",
  connectionStatus = "live",
  refreshIntervalLabel = "Refreshes every 30 seconds",
  generatedAt,
  isRefreshing = false,
}: LiveStatusHeaderProps) {
  const connection = CONNECTION_COPY[connectionStatus]
  const showRefreshingDetail = isRefreshing && connectionStatus === "live"
  const detailText = showRefreshingDetail ? "Updating availability…" : connection.detail

  return (
    <section
      aria-label="Network status"
      className="bg-header text-header-foreground relative isolate overflow-hidden rounded-2xl px-4 py-5 shadow-lg shadow-black/10 sm:px-6 sm:py-6 md:px-8 md:py-7"
    >
      <div
        aria-hidden="true"
        className="bg-teal/25 pointer-events-none absolute -top-24 -right-16 -z-10 size-72 rounded-full blur-3xl"
      />

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <Activity className="text-teal-bright size-3.5 shrink-0" aria-hidden="true" />
              <span className="text-header-muted truncate text-[0.6875rem] font-semibold tracking-[0.18em]">
                {label}
              </span>
            </div>
            <ThemeToggle />
          </div>
          <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight text-balance sm:text-[2rem] md:text-[2.5rem] md:leading-none">
            {title}
          </h1>
          <p className="text-header-muted max-w-md text-sm md:text-[0.9375rem]">{description}</p>
        </div>

        <div className="flex min-w-0 flex-col items-start gap-3 md:items-end">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
            {connection.isLive ? (
              <span className="relative flex size-2.5 shrink-0">
                <span className="live-ping bg-teal-bright absolute inline-flex size-full rounded-full" />
                <span className="bg-teal-bright relative inline-flex size-2.5 rounded-full" />
              </span>
            ) : (
              <span className="bg-header-muted size-2.5 shrink-0 rounded-full" />
            )}
            <span className="text-header-foreground text-xs font-semibold">{connection.badge}</span>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <span className="text-header-muted text-xs">{refreshIntervalLabel}</span>
          </div>
          <div className="text-header-muted inline-flex items-center gap-1.5 text-xs">
            <RefreshCw
              className={cn("size-3.5 shrink-0", isRefreshing && "refresh-spin")}
              aria-hidden="true"
            />
            {generatedAt && connectionStatus === "live" && !showRefreshingDetail ? (
              <time dateTime={generatedAt}>Updated just now</time>
            ) : (
              <span>{detailText}</span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
