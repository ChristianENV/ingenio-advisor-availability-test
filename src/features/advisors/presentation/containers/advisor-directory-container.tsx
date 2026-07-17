"use client"

import { AdvisorConnectionPreviewDialog } from "@/features/advisors/presentation/components/advisor-connection-preview-dialog"
import { AdvisorDirectorySkeleton } from "@/features/advisors/presentation/components/advisor-directory-skeleton"
import { AdvisorDirectoryView } from "@/features/advisors/presentation/components/advisor-directory-view"
import type {
  AdvisorListStatus,
  AdvisorLiveConnectionStatus,
} from "@/features/advisors/presentation/types/advisor-view"
import { useAdvisorDirectoryViewModel } from "@/features/advisors/presentation/view-models/use-advisor-directory-view-model"

/**
 * Client composition root for the advisor directory. Real-time roster data comes
 * from the hydrated TanStack Query cache and `/api/advisors` polling — not fixtures.
 *
 * Call and chat open a local simulated connection dialog only. No telephony,
 * messaging service, or billing is performed.
 */
export function AdvisorDirectoryContainer() {
  const viewModel = useAdvisorDirectoryViewModel()

  if (viewModel.isInitialLoading) {
    return <AdvisorDirectorySkeleton />
  }

  let status: AdvisorListStatus = "ready"

  if (viewModel.isInitialError) {
    status = "error"
  } else if (viewModel.isDirectoryEmpty) {
    status = "empty"
  }

  let connectionStatus: AdvisorLiveConnectionStatus = "live"

  if (viewModel.isInitialError) {
    connectionStatus = "unavailable"
  } else if (viewModel.hasBackgroundError) {
    connectionStatus = "delayed"
  } else if (viewModel.isRefreshing) {
    connectionStatus = "updating"
  }

  return (
    <>
      <AdvisorDirectoryView
        status={status}
        advisors={viewModel.visibleAdvisors}
        totalCount={viewModel.totalAdvisors}
        isRefreshing={viewModel.isRefreshing}
        connectionStatus={connectionStatus}
        generatedAt={viewModel.generatedAt}
        hasBackgroundError={viewModel.hasBackgroundError}
        searchQuery={viewModel.searchValue}
        onSearchQueryChange={viewModel.setSearchValue}
        onClearSearch={viewModel.clearSearch}
        presenceFilter={viewModel.presenceFilter}
        onPresenceFilterChange={viewModel.setPresenceFilter}
        filterCounts={viewModel.presenceCounts}
        hasActiveFilters={viewModel.hasActiveFilters}
        onClearFilters={viewModel.resetControls}
        onCall={viewModel.openCallPreview}
        onChat={viewModel.openChatPreview}
        onRetry={viewModel.retry}
      />
      <AdvisorConnectionPreviewDialog
        preview={viewModel.connectionPreview}
        open={viewModel.isConnectionPreviewOpen}
        onOpenChange={viewModel.setConnectionPreviewOpen}
      />
    </>
  )
}
