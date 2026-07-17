import { previewAdvisors } from "@/features/advisors/presentation/fixtures/preview-advisors"
import { AdvisorDirectoryView } from "@/features/advisors/presentation/components/advisor-directory-view"

/**
 * Presentation preview: fixtures feed the View directly.
 * Search/filter controls and data fetching arrive in later commits/features.
 */
export default function HomePage() {
  return (
    <AdvisorDirectoryView
      status="ready"
      advisors={previewAdvisors}
      isRefreshing={false}
      lastUpdatedLabel="Updated just now"
    />
  )
}
