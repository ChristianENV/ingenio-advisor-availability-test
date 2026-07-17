import {
  advisorDirectoryResponseSchema,
  type AdvisorDirectoryResponse,
} from "../../contracts/advisor-directory.contract"
import { createAdvisorDirectoryQuery } from "../composition/create-advisor-directory-query"

/**
 * Server-only query function for prefetching the advisor directory. Runs the
 * existing composition (read-only SQLite + deterministic availability), then
 * validates the result with the shared contract so the dehydrated cache only
 * holds serializable, contract-safe data. Never performs an HTTP call.
 */
export async function prefetchAdvisorDirectory(): Promise<AdvisorDirectoryResponse> {
  const getAdvisorDirectory = createAdvisorDirectoryQuery()
  const directory = await getAdvisorDirectory()

  return advisorDirectoryResponseSchema.parse(directory)
}
