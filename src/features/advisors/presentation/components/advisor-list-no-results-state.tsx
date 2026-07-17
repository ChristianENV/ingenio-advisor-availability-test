import { SearchX } from "lucide-react"

type AdvisorListNoResultsStateProps = {
  onClearFilters?: () => void
}

/**
 * Distinct from the empty dataset state: filters are active but matched nothing.
 */
export function AdvisorListNoResultsState({ onClearFilters }: AdvisorListNoResultsStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="bg-teal-soft text-teal-deep flex size-12 items-center justify-center rounded-full">
        <SearchX className="size-5" aria-hidden="true" />
      </span>
      <p className="text-ink text-base font-semibold">No matching advisors</p>
      <p className="text-muted-ink max-w-xs text-sm">
        Try a different name or clear the Online / Offline filter to see the full directory.
      </p>
      {onClearFilters ? (
        <button
          type="button"
          onClick={onClearFilters}
          className="border-hairline bg-surface text-ink hover:bg-canvas focus-visible:ring-ring focus-visible:ring-offset-surface mt-2 inline-flex h-11 items-center justify-center rounded-xl border px-5 text-sm font-semibold transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          Clear search and filters
        </button>
      ) : null}
    </div>
  )
}
