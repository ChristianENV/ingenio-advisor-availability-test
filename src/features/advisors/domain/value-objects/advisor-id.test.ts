import { describe, expect, it } from "vitest"

import { createAdvisorId } from "./advisor-id"

describe("createAdvisorId", () => {
  it("accepts valid string and numeric ids", () => {
    expect(createAdvisorId("1")).toBe("1")
    expect(createAdvisorId(12)).toBe("12")
  })

  it("trims surrounding whitespace", () => {
    expect(createAdvisorId("  7  ")).toBe("7")
  })

  it("rejects an empty string", () => {
    expect(() => createAdvisorId("")).toThrow(/empty/i)
  })

  it("rejects whitespace-only ids", () => {
    expect(() => createAdvisorId("   ")).toThrow(/empty/i)
  })
})
