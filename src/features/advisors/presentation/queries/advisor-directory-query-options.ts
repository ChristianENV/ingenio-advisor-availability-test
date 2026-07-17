"use client"

import { queryOptions } from "@tanstack/react-query"

import { ADVISOR_REFRESH_INTERVAL_MS } from "../../application/advisor-refresh-interval"
import { advisorDirectoryQueryKey } from "../../application/queries/advisor-directory-query-key"
import type { AdvisorDirectoryResponse } from "../../contracts/advisor-directory.contract"
import { AdvisorDirectoryHttpError } from "../../infrastructure/http/client/advisor-directory-http.error"
import { fetchAdvisorDirectory } from "../../infrastructure/http/client/fetch-advisor-directory"

const MAX_QUERY_RETRIES = 2

function shouldRetryAdvisorDirectoryQuery(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_QUERY_RETRIES) {
    return false
  }

  if (error instanceof AdvisorDirectoryHttpError) {
    if (error.kind === "contract") {
      return false
    }

    if (
      error.kind === "http" &&
      error.status !== undefined &&
      error.status >= 400 &&
      error.status < 500
    ) {
      return false
    }
  }

  return true
}

export function advisorDirectoryQueryOptions() {
  return queryOptions<
    AdvisorDirectoryResponse,
    AdvisorDirectoryHttpError,
    AdvisorDirectoryResponse,
    typeof advisorDirectoryQueryKey
  >({
    queryKey: advisorDirectoryQueryKey,
    queryFn: ({ signal }) => fetchAdvisorDirectory(signal),
    staleTime: ADVISOR_REFRESH_INTERVAL_MS,
    refetchInterval: (query) =>
      query.state.data?.meta.refreshIntervalMs ?? ADVISOR_REFRESH_INTERVAL_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: shouldRetryAdvisorDirectoryQuery,
  })
}
