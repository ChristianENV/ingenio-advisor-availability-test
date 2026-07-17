import { describe, expect, it } from "vitest"

import { GET } from "./route"
import { ADVISOR_REFRESH_INTERVAL_MS } from "@/features/advisors/application/advisor-refresh-interval"
import { advisorDirectoryResponseSchema } from "@/features/advisors/contracts/advisor-directory.contract"

describe("GET /api/advisors", () => {
  it("returns a validated no-store JSON directory", async () => {
    const response = await GET()
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(response.headers.get("Cache-Control")).toBe("no-store")
    expect(response.headers.get("Content-Type")).toMatch(/application\/json/)

    const parsed = advisorDirectoryResponseSchema.parse(body)

    expect(parsed.data).toHaveLength(12)
    expect(parsed.meta.refreshIntervalMs).toBe(ADVISOR_REFRESH_INTERVAL_MS)

    for (const advisor of parsed.data) {
      if (advisor.presence === "offline") {
        expect(advisor.channels).toEqual({
          call: "unavailable",
          chat: "unavailable",
        })
      }
    }
  })
})
