import { QueryClient, environmentManager } from "@tanstack/react-query"

import { ADVISOR_REFRESH_INTERVAL_MS } from "@/features/advisors/application/advisor-refresh-interval"

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: ADVISOR_REFRESH_INTERVAL_MS,
        retry: 1,
      },
    },
  })
}

let browserQueryClient: QueryClient | undefined

export function getQueryClient(): QueryClient {
  if (environmentManager.isServer()) {
    return makeQueryClient()
  }

  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient()
  }

  return browserQueryClient
}
