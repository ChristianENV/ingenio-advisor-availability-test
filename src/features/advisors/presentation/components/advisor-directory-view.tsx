import type { AdvisorDirectoryViewProps } from "../types/advisor-view"
import { AdvisorDirectoryRefreshNotice } from "./advisor-directory-refresh-notice"
import { AdvisorDirectoryToolbar } from "./advisor-directory-toolbar"
import { AdvisorListView } from "./advisor-list-view"
import { LiveStatusHeader } from "./live-status-header"

export function AdvisorDirectoryView({
  status = "ready",
  advisors,
  totalCount,
  isRefreshing = false,
  connectionStatus = "live",
  generatedAt,
  hasBackgroundError = false,
  searchQuery,
  onSearchQueryChange,
  onClearSearch,
  presenceFilter,
  onPresenceFilterChange,
  filterCounts,
  hasActiveFilters = false,
  onClearFilters,
  onCall,
  onChat,
  onRetry,
}: AdvisorDirectoryViewProps) {
  const directoryTotal = totalCount ?? advisors.length
  const showToolbar =
    status === "ready" &&
    directoryTotal > 0 &&
    typeof searchQuery === "string" &&
    typeof onSearchQueryChange === "function" &&
    typeof onClearSearch === "function" &&
    presenceFilter !== undefined &&
    typeof onPresenceFilterChange === "function" &&
    filterCounts !== undefined

  const showResultSummary = status === "ready" && hasActiveFilters
  const visibleCount = advisors.length
  const isNoResults = status === "ready" && hasActiveFilters && visibleCount === 0

  return (
    <main className="mx-auto w-full max-w-[1160px] px-4 pt-6 pb-16 sm:pt-8 md:px-6 md:pt-10">
      <LiveStatusHeader
        connectionStatus={connectionStatus}
        generatedAt={generatedAt}
        isRefreshing={isRefreshing}
      />

      <div aria-live="polite" role="status" className="sr-only">
        {isRefreshing ? "Updating availability" : ""}
      </div>

      <section aria-labelledby="roster-heading" className="mt-7 md:mt-8">
        <div className="mb-4 flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <h2 id="roster-heading" className="text-ink text-lg font-semibold tracking-tight">
              Advisor directory
            </h2>
            {status === "ready" && directoryTotal > 0 && !hasActiveFilters ? (
              <span className="bg-teal-soft text-teal-deep inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums">
                {directoryTotal} {directoryTotal === 1 ? "advisor" : "advisors"}
              </span>
            ) : null}
            {showResultSummary ? (
              <span className="bg-teal-soft text-teal-deep inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums">
                {visibleCount} of {directoryTotal} advisors
              </span>
            ) : null}
          </div>
          <p className="text-muted-ink text-sm">Choose how you want to connect</p>
        </div>

        {hasBackgroundError ? <AdvisorDirectoryRefreshNotice onRetry={onRetry} /> : null}

        {showToolbar ? (
          <AdvisorDirectoryToolbar
            searchQuery={searchQuery}
            onSearchQueryChange={onSearchQueryChange}
            onClearSearch={onClearSearch}
            presenceFilter={presenceFilter}
            onPresenceFilterChange={onPresenceFilterChange}
            filterCounts={filterCounts}
          />
        ) : null}

        <AdvisorListView
          status={status}
          advisors={advisors}
          isRefreshing={isRefreshing}
          isNoResults={isNoResults}
          onClearFilters={onClearFilters}
          onCall={onCall}
          onChat={onChat}
          onRetry={onRetry}
        />
      </section>
    </main>
  )
}
