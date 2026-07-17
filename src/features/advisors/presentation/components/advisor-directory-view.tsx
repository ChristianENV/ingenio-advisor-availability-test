import type { AdvisorDirectoryViewProps } from "../types/advisor-view"
import { AdvisorListView } from "./advisor-list-view"
import { LiveStatusHeader } from "./live-status-header"

export function AdvisorDirectoryView({
  status = "ready",
  advisors,
  isRefreshing = false,
  lastUpdatedLabel = "Updated just now",
  onCall,
  onChat,
  onRetry,
}: AdvisorDirectoryViewProps) {
  const showCount = status === "ready" && advisors.length > 0
  const advisorCount = advisors.length

  return (
    <main className="mx-auto w-full max-w-[1160px] px-4 pt-6 pb-16 sm:pt-8 md:px-6 md:pt-10">
      <LiveStatusHeader
        isRefreshing={isRefreshing}
        lastUpdatedLabel={lastUpdatedLabel}
      />

      <div aria-live="polite" role="status" className="sr-only">
        {isRefreshing ? "Updating availability" : ""}
      </div>

      <section aria-labelledby="roster-heading" className="mt-7 md:mt-8">
        <div className="mb-4 flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <h2
              id="roster-heading"
              className="text-lg font-semibold tracking-tight text-ink"
            >
              Advisor directory
            </h2>
            {showCount ? (
              <span className="inline-flex items-center rounded-full bg-teal-soft px-2.5 py-0.5 text-xs font-semibold text-teal-deep tabular-nums">
                {advisorCount} {advisorCount === 1 ? "advisor" : "advisors"}
              </span>
            ) : null}
          </div>
          <p className="text-sm text-muted-ink">
            Choose how you want to connect
          </p>
        </div>

        <AdvisorListView
          status={status}
          advisors={advisors}
          isRefreshing={isRefreshing}
          onCall={onCall}
          onChat={onChat}
          onRetry={onRetry}
        />
      </section>
    </main>
  )
}
