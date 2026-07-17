"use client"

import { useMemo, useState } from "react"

import type {
  AdvisorCardViewProps,
  AdvisorPresenceFilter,
} from "../types/advisor-view"
import { filterAdvisorDirectory } from "./filter-advisor-directory"

/**
 * Local UI state for directory search and presence filters.
 * Does not fetch or simulate server state — fixtures (or a later query layer)
 * supply the advisor list.
 */
export function useAdvisorDirectoryControls(
  advisors: AdvisorCardViewProps[],
) {
  const [searchQuery, setSearchQuery] = useState("")
  const [presenceFilter, setPresenceFilter] =
    useState<AdvisorPresenceFilter>("all")

  // Memoize so list children receive a stable derived array while typing/filtering.
  const derived = useMemo(
    () =>
      filterAdvisorDirectory({
        advisors,
        searchQuery,
        presenceFilter,
      }),
    [advisors, searchQuery, presenceFilter],
  )

  function clearSearch() {
    setSearchQuery("")
  }

  function clearAllFilters() {
    setSearchQuery("")
    setPresenceFilter("all")
  }

  return {
    searchQuery,
    setSearchQuery,
    presenceFilter,
    setPresenceFilter,
    filteredAdvisors: derived.filteredAdvisors,
    filterCounts: derived.counts,
    hasActiveFilters: derived.hasActiveFilters,
    isNoResults: derived.isNoResults,
    clearSearch,
    clearAllFilters,
    totalCount: advisors.length,
  }
}
