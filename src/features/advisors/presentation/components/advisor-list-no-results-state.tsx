import { SearchX } from "lucide-react"

type AdvisorListNoResultsStateProps = {
  onClearFilters?: () => void
}

/**
 * Distinct from the empty dataset state: filters are active but matched nothing.
 */
export function AdvisorListNoResultsState({
  onClearFilters,
}: AdvisorListNoResultsStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-teal-soft text-teal-deep">
        <SearchX className="size-5" aria-hidden="true" />
      </span>
      <p className="text-base font-semibold text-ink">No matching advisors</p>
      <p className="max-w-xs text-sm text-muted-ink">
        Try a different name or clear the Online / Offline filter to see the
        full directory.
      </p>
      {onClearFilters ? (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-2 inline-flex h-11 items-center justify-center rounded-xl border border-hairline bg-surface px-5 text-sm font-semibold text-ink transition-colors duration-150 outline-none hover:bg-canvas focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          Clear search and filters
        </button>
      ) : null}
    </div>
  )
}
