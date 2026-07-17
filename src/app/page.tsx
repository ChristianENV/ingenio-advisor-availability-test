import { connection } from "next/server"
import { HydrationBoundary, dehydrate } from "@tanstack/react-query"

import { ADVISOR_REFRESH_INTERVAL_MS } from "@/features/advisors/application/advisor-refresh-interval"
import { prefetchAdvisorDirectory } from "@/features/advisors/infrastructure/server/prefetch-advisor-directory"
import { AdvisorDirectoryContainer } from "@/features/advisors/presentation/containers/advisor-directory-container"
import { advisorDirectoryQueryKey } from "@/features/advisors/presentation/queries/advisor-directory-query-key"
import { getQueryClient } from "@/lib/react-query/get-query-client"

/**
 * Server Component entry for the advisor directory.
 *
 * `connection()` opts the route out of prerendering: the synchronous
 * `better-sqlite3` driver and time-based availability must run per request so
 * the build never captures a stale snapshot.
 *
 * A fresh per-request QueryClient prefetches the directory through the existing
 * composition, then the dehydrated cache is handed to the client via
 * `HydrationBoundary`. If the prefetch throws, `prefetchQuery` swallows the
 * error (it does not rethrow), so the container still renders and the client
 * HTTP query can retry `/api/advisors`.
 */
export default async function HomePage() {
  await connection()

  const queryClient = getQueryClient()

  await queryClient.prefetchQuery({
    queryKey: advisorDirectoryQueryKey,
    queryFn: prefetchAdvisorDirectory,
    staleTime: ADVISOR_REFRESH_INTERVAL_MS,
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AdvisorDirectoryContainer />
    </HydrationBoundary>
  )
}
