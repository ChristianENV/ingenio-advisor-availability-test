import { describe, expect, it } from "vitest"

import { formatAdvisorRateAmount } from "./format-advisor-rate"

describe("formatAdvisorRateAmount", () => {
  it("formats common cent amounts as en-US USD", () => {
    expect(formatAdvisorRateAmount(499)).toBe("$4.99")
    expect(formatAdvisorRateAmount(249)).toBe("$2.49")
    expect(formatAdvisorRateAmount(850)).toBe("$8.50")
  })

  it("preserves precision for whole-dollar and odd-cent amounts", () => {
    expect(formatAdvisorRateAmount(100)).toBe("$1.00")
    expect(formatAdvisorRateAmount(1)).toBe("$0.01")
    expect(formatAdvisorRateAmount(425)).toBe("$4.25")
  })

  it("uses an explicit en-US currency formatter rather than locale defaults", () => {
    const formatted = formatAdvisorRateAmount(799)

    expect(formatted).toMatch(/^\$\d+\.\d{2}$/)
    expect(formatted).toBe("$7.99")
  })
})
