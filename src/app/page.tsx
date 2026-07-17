"use client"

import { previewAdvisors } from "@/features/advisors/presentation/fixtures/preview-advisors"
import { AdvisorDirectoryView } from "@/features/advisors/presentation/components/advisor-directory-view"
import { useAdvisorDirectoryControls } from "@/features/advisors/presentation/view-models/use-advisor-directory-controls"

/**
 * Preview composition: fixtures → local controls → pure View.
 * A later feature can replace fixtures with TanStack Query without rewriting Views.
 */
export default function HomePage() {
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
