import type {
  AdvisorCardViewProps,
  AdvisorListStatus,
} from "../types/advisor-view"
import { AdvisorCardView } from "./advisor-card-view"
import { AdvisorListEmptyState } from "./advisor-list-empty-state"
import { AdvisorListErrorState } from "./advisor-list-error-state"
import { AdvisorListNoResultsState } from "./advisor-list-no-results-state"
import { AdvisorListSkeleton } from "./advisor-list-skeleton"

type AdvisorListViewProps = {
  status: AdvisorListStatus
  advisors: AdvisorCardViewProps[]
  isRefreshing?: boolean
  /** Filtered-no-results is distinct from an empty dataset. */
  isNoResults?: boolean
  onClearFilters?: () => void
  onCall?: (advisorId: number) => void
  onChat?: (advisorId: number) => void
  onRetry?: () => void
}

export function AdvisorListView({
  status,
  advisors,
  isRefreshing = false,
  isNoResults = false,
  onClearFilters,
  onCall,
  onChat,
  onRetry,
}: AdvisorListViewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-sm shadow-black/[0.03] dark:shadow-black/30">
      {status === "loading" ? (
        <AdvisorListSkeleton />
      ) : status === "error" ? (
        <AdvisorListErrorState onRetry={onRetry} />
      ) : status === "empty" ? (
        <AdvisorListEmptyState />
      ) : isNoResults ? (
        <AdvisorListNoResultsState onClearFilters={onClearFilters} />
      ) : advisors.length === 0 ? (
        <AdvisorListEmptyState />
      ) : (
        <ul className="divide-y divide-hairline">
          {advisors.map((advisor) => (
            <li key={advisor.id}>
              <AdvisorCardView
                {...advisor}
                isRefreshing={isRefreshing}
                onCall={onCall}
                onChat={onChat}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
