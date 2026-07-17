import { Activity, RefreshCw } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

type LiveStatusHeaderProps = {
  label?: string
  title?: string
  description?: string
  isLive?: boolean
  refreshIntervalLabel?: string
  lastUpdatedLabel?: string
  isRefreshing?: boolean
}

export function LiveStatusHeader({
  label = "LIVE ADVISOR NETWORK",
  title = "Advisor availability",
  description = "See who is available and connect instantly by call or chat.",
  isLive = true,
  refreshIntervalLabel = "Refreshes every 30 seconds",
  lastUpdatedLabel = "Updated just now",
  isRefreshing = false,
}: LiveStatusHeaderProps) {
  return (
    <section
      aria-label="Network status"
      className="relative isolate overflow-hidden rounded-2xl bg-header px-4 py-5 text-header-foreground shadow-lg shadow-black/10 sm:px-6 sm:py-6 md:px-8 md:py-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-teal/25 blur-3xl"
      />

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <Activity
                className="size-3.5 shrink-0 text-teal-bright"
                aria-hidden="true"
              />
              <span className="truncate text-[0.6875rem] font-semibold tracking-[0.18em] text-header-muted">
                {label}
              </span>
            </div>
            <ThemeToggle />
          </div>
          <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight text-balance sm:text-[2rem] md:text-[2.5rem] md:leading-none">
            {title}
          </h1>
          <p className="max-w-md text-sm text-header-muted md:text-[0.9375rem]">
            {description}
          </p>
        </div>

        <div className="flex min-w-0 flex-col items-start gap-3 md:items-end">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
            {isLive ? (
              <span className="relative flex size-2.5 shrink-0">
                <span className="live-ping absolute inline-flex size-full rounded-full bg-teal-bright" />
                <span className="relative inline-flex size-2.5 rounded-full bg-teal-bright" />
              </span>
            ) : (
              <span className="size-2.5 shrink-0 rounded-full bg-header-muted" />
            )}
            <span className="text-xs font-semibold text-header-foreground">
              {isLive ? "Live" : "Offline"}
            </span>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <span className="text-xs text-header-muted">
              {refreshIntervalLabel}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-header-muted">
            <RefreshCw
              className={cn("size-3.5 shrink-0", isRefreshing && "refresh-spin")}
              aria-hidden="true"
            />
            <span>
              {isRefreshing ? "Updating availability" : lastUpdatedLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
