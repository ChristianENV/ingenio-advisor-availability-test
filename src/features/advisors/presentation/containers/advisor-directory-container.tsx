"use client"

import { previewAdvisors } from "@/features/advisors/presentation/fixtures/preview-advisors"
import { AdvisorDirectoryView } from "@/features/advisors/presentation/components/advisor-directory-view"
import { useAdvisorDirectoryControls } from "@/features/advisors/presentation/view-models/use-advisor-directory-controls"

/**
 * Client container for the advisor directory. Rendered inside the server
 * `HydrationBoundary`, so the dehydrated query cache is available for the
 * upcoming ViewModel wiring. Presentation still uses preview fixtures until the
 * hook consumes the hydrated query in a later step.
 */
export function AdvisorDirectoryContainer() {
  const {
    searchQuery,
    setSearchQuery,
    presenceFilter,
    setPresenceFilter,
    filteredAdvisors,
    filterCounts,
    hasActiveFilters,
    clearSearch,
    clearAllFilters,
    totalCount,
  } = useAdvisorDirectoryControls(previewAdvisors)

  return (
    <AdvisorDirectoryView
      status="ready"
      advisors={filteredAdvisors}
      totalCount={totalCount}
      isRefreshing={false}
      lastUpdatedLabel="Updated just now"
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      onClearSearch={clearSearch}
      presenceFilter={presenceFilter}
      onPresenceFilterChange={setPresenceFilter}
      filterCounts={filterCounts}
      hasActiveFilters={hasActiveFilters}
      onClearFilters={clearAllFilters}
    />
  )
}
