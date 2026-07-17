import {
  advisorDirectoryErrorSchema,
  advisorDirectoryResponseSchema,
} from "@/features/advisors/infrastructure/http/advisor-directory.schemas"
import { createAdvisorDirectoryQuery } from "@/features/advisors/infrastructure/composition/create-advisor-directory-query"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const getAdvisorDirectory = createAdvisorDirectoryQuery()

const PUBLIC_ERROR = {
  code: "ADVISOR_DIRECTORY_UNAVAILABLE",
  message: "Advisor directory is temporarily unavailable. Please try again shortly.",
} as const

const CACHE_CONTROL = "private, max-age=0, s-maxage=30, stale-while-revalidate=30"

export async function GET() {
  try {
    const directory = await getAdvisorDirectory()
    const responseBody = advisorDirectoryResponseSchema.parse(directory)

    return Response.json(responseBody, {
      status: 200,
      headers: {
        "Cache-Control": CACHE_CONTROL,
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    console.error("Advisor directory request failed", { message })

    const errorBody = advisorDirectoryErrorSchema.parse({
      error: PUBLIC_ERROR,
    })

    return Response.json(errorBody, {
      status: 500,
      headers: {
        "Cache-Control": "no-store",
      },
    })
  }
}
