import {
  advisorDirectoryErrorSchema,
  advisorDirectoryResponseSchema,
  type AdvisorDirectoryResponse,
} from "../../../contracts/advisor-directory.contract"
import { AdvisorDirectoryHttpError } from "./advisor-directory-http.error"

const ADVISOR_DIRECTORY_PATH = "/api/advisors" as const

const GENERIC_UNAVAILABLE_MESSAGE =
  "Advisor directory is temporarily unavailable. Please try again shortly."

/**
 * Fetches and validates the public advisor directory from the BFF route.
 */
export async function fetchAdvisorDirectory(
  signal?: AbortSignal,
): Promise<AdvisorDirectoryResponse> {
  let response: Response

  try {
    response = await fetch(ADVISOR_DIRECTORY_PATH, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
      signal,
    })
  } catch (cause) {
    throw new AdvisorDirectoryHttpError("Unable to reach the advisor directory.", {
      kind: "network",
      cause,
    })
  }

  let body: unknown

  try {
    body = await response.json()
  } catch (cause) {
    throw new AdvisorDirectoryHttpError(GENERIC_UNAVAILABLE_MESSAGE, {
      kind: "contract",
      cause,
    })
  }

  if (!response.ok) {
    const parsedError = advisorDirectoryErrorSchema.safeParse(body)

    throw new AdvisorDirectoryHttpError(
      parsedError.success ? parsedError.data.error.message : GENERIC_UNAVAILABLE_MESSAGE,
      {
        kind: "http",
        status: response.status,
        code: parsedError.success ? parsedError.data.error.code : undefined,
      },
    )
  }

  const parsedResponse = advisorDirectoryResponseSchema.safeParse(body)

  if (!parsedResponse.success) {
    throw new AdvisorDirectoryHttpError(GENERIC_UNAVAILABLE_MESSAGE, {
      kind: "contract",
      cause: parsedResponse.error,
    })
  }

  return parsedResponse.data
}
