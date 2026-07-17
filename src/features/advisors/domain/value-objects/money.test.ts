import { describe, expect, it } from "vitest"

import { createMoneyCents } from "./money"

describe("createMoneyCents", () => {
  it("accepts positive integers", () => {
    expect(createMoneyCents(1)).toBe(1)
    expect(createMoneyCents(499)).toBe(499)
  })

  it("rejects zero", () => {
    expect(() => createMoneyCents(0)).toThrow(/positive/i)
  })

  it("rejects negative amounts", () => {
    expect(() => createMoneyCents(-1)).toThrow(/positive/i)
  })

  it("rejects decimal amounts", () => {
    expect(() => createMoneyCents(4.99)).toThrow(/integer/i)
  })

  it("keeps rates as integer cents rather than floats", () => {
    const amount = createMoneyCents(499)
    expect(Number.isInteger(amount)).toBe(true)
    expect(amount).not.toBe(4.99)
  })
})
