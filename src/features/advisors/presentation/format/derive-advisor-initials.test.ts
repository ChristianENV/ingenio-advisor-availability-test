import { describe, expect, it } from "vitest"

import { deriveAdvisorInitials } from "./derive-advisor-initials"

describe("deriveAdvisorInitials", () => {
  it("uses up to two characters from a single-word name", () => {
    expect(deriveAdvisorInitials("RexFrederick")).toBe("RE")
    expect(deriveAdvisorInitials("A")).toBe("A")
  })

  it("uses first and last word initials for multi-word names", () => {
    expect(deriveAdvisorInitials("Advisor Laura")).toBe("AL")
    expect(deriveAdvisorInitials("Miss Elisabeth")).toBe("ME")
    expect(deriveAdvisorInitials("Sophia Lang")).toBe("SL")
  })

  it("trims extra whitespace before deriving initials", () => {
    expect(deriveAdvisorInitials("  Advisor   Laura  ")).toBe("AL")
    expect(deriveAdvisorInitials("\tRexFrederick\n")).toBe("RE")
  })

  it("returns a stable, uppercase, UI-sized result", () => {
    const initials = deriveAdvisorInitials("Advisor Jada")

    expect(initials).toBe("AJ")
    expect(initials).toBe(deriveAdvisorInitials("Advisor Jada"))
    expect(initials.length).toBeLessThanOrEqual(2)
    expect(initials).toBe(initials.toUpperCase())
  })
})
