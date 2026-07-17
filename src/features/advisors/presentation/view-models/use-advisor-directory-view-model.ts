"use client"

import { useCallback, useMemo } from "react"

import { mapAdvisorDirectoryItemToCard } from "../mappers/map-advisor-directory-item-to-card"
import type { AdvisorCardViewProps } from "../types/advisor-view"
import { useAdvisorDirectoryQuery } from "../queries/use-advisor-directory-query"
import { useAdvisorConnectionPreview } from "./use-advisor-connection-preview"
import { useAdvisorDirectoryControls } from "./use-advisor-directory-controls"

const EMPTY_ADVISOR_CARDS: AdvisorCardViewProps[] = []

/**
 * Composes TanStack Query, presentation mapping, and local search/filter state
 * for the advisor directory. The View receives only display-ready fields.
 */
export function useAdvisorDirectoryViewModel() {
  const { data, isPending, isError, isFetching, isRefetchError, isSuccess, refetch } =
    useAdvisorDirectoryQuery()

  const mappedAdvisors = useMemo(() => {
    if (!data) {
      return EMPTY_ADVISOR_CARDS
    }

    return data.data.map(mapAdvisorDirectoryItemToCard)
  }, [data])

  const controls = useAdvisorDirectoryControls(mappedAdvisors)
  const {
    connectionPreview,
    isConnectionPreviewOpen,
    openCallPreview,
    openChatPreview,
    closeConnectionPreview,
  } = useAdvisorConnectionPreview(mappedAdvisors)

  const isInitialLoading = isPending
  const isInitialError = isError && data === undefined
  const isRefreshing = isFetching && data !== undefined
  const hasBackgroundError = isRefetchError
  const isDirectoryEmpty = isSuccess && data !== undefined && data.data.length === 0

  const generatedAt = data?.meta.generatedAt

  const retry = useCallback(() => {
    void refetch()
  }, [refetch])

  const setConnectionPreviewOpen = useCallback(
    (open: boolean) => {
      if (!open) {
        closeConnectionPreview()
      }
    },
    [closeConnectionPreview],
  )

  return {
    visibleAdvisors: controls.filteredAdvisors,
    totalAdvisors: controls.totalCount,
    resultCount: controls.filteredAdvisors.length,
    presenceCounts: controls.filterCounts,
    searchValue: controls.searchQuery,
    setSearchValue: controls.setSearchQuery,
    clearSearch: controls.clearSearch,
    presenceFilter: controls.presenceFilter,
    setPresenceFilter: controls.setPresenceFilter,
    resetControls: controls.clearAllFilters,
    hasActiveFilters: controls.hasActiveFilters,
    isNoResults: controls.isNoResults,
    isInitialLoading,
    isInitialError,
    isRefreshing,
    hasBackgroundError,
    isDirectoryEmpty,
    generatedAt,
    retry,
    connectionPreview,
    isConnectionPreviewOpen,
    openCallPreview,
    openChatPreview,
    setConnectionPreviewOpen,
  }
}
