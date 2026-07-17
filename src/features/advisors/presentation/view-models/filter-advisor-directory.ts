import type {
  AdvisorCardViewProps,
  AdvisorPresenceFilter,
} from "../types/advisor-view"

export type AdvisorDirectoryFilterInput = {
  advisors: AdvisorCardViewProps[]
  searchQuery: string
  presenceFilter: AdvisorPresenceFilter
}

export type AdvisorDirectoryFilterResult = {
  filteredAdvisors: AdvisorCardViewProps[]
  counts: {
    all: number
    online: number
    offline: number
  }
  /** True when search text or a non-all presence filter is active. */
  hasActiveFilters: boolean
  /** True when filters are active and nothing matches. */
  isNoResults: boolean
}

/**
 * Pure directory filtering for search + presence.
 * Kept free of React so it can be unit tested later without mounting UI.
 */
export function filterAdvisorDirectory({
  advisors,
  searchQuery,
  presenceFilter,
}: AdvisorDirectoryFilterInput): AdvisorDirectoryFilterResult {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const counts = {
    all: advisors.length,
    online: advisors.filter((advisor) => advisor.presence === "online").length,
    offline: advisors.filter((advisor) => advisor.presence === "offline")
      .length,
  }

  const filteredAdvisors = advisors.filter((advisor) => {
    const matchesPresence =
      presenceFilter === "all" || advisor.presence === presenceFilter
    const matchesSearch =
      normalizedQuery.length === 0 ||
      advisor.name.toLowerCase().includes(normalizedQuery)
    return matchesPresence && matchesSearch
  })

  const hasActiveFilters =
    normalizedQuery.length > 0 || presenceFilter !== "all"

  return {
    filteredAdvisors,
    counts,
    hasActiveFilters,
    isNoResults: hasActiveFilters && filteredAdvisors.length === 0,
  }
}
