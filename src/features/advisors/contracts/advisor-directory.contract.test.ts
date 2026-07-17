import { describe, expect, it } from "vitest"

import { ADVISOR_REFRESH_INTERVAL_MS } from "../application/advisor-refresh-interval"
import {
  advisorDirectoryErrorSchema,
  advisorDirectoryResponseSchema,
} from "./advisor-directory.contract"

const validResponse = {
  data: [
    {
      id: "1",
      name: "Advisor Laura",
      avatarUrl: "/advisors/laura.png",
      ratePerMinuteCents: 499,
      presence: "online",
      channels: {
        call: "available",
        chat: "unavailable",
      },
    },
  ],
  meta: {
    generatedAt: "2026-07-17T08:00:00.000Z",
    refreshIntervalMs: ADVISOR_REFRESH_INTERVAL_MS,
  },
} as const

describe("advisor directory HTTP contract", () => {
  it("accepts a valid public response", () => {
    expect(() => advisorDirectoryResponseSchema.parse(validResponse)).not.toThrow()
  })

  it("rejects an invalid presence", () => {
    expect(() =>
      advisorDirectoryResponseSchema.parse({
        ...validResponse,
        data: [{ ...validResponse.data[0], presence: "busy" }],
      }),
    ).toThrow()
  })

  it("rejects zero, negative, and decimal rates", () => {
    for (const ratePerMinuteCents of [0, -1, 4.99]) {
      expect(() =>
        advisorDirectoryResponseSchema.parse({
          ...validResponse,
          data: [{ ...validResponse.data[0], ratePerMinuteCents }],
        }),
      ).toThrow()
    }
  })

  it("rejects an invalid generatedAt", () => {
    expect(() =>
      advisorDirectoryResponseSchema.parse({
        ...validResponse,
        meta: { ...validResponse.meta, generatedAt: "not-a-date" },
      }),
    ).toThrow()
  })

  it("rejects refreshIntervalMs values other than the advisor refresh policy", () => {
    expect(() =>
      advisorDirectoryResponseSchema.parse({
        ...validResponse,
        meta: { ...validResponse.meta, refreshIntervalMs: 15_000 },
      }),
    ).toThrow()
  })

  it("rejects invalid channel states", () => {
    expect(() =>
      advisorDirectoryResponseSchema.parse({
        ...validResponse,
        data: [
          {
            ...validResponse.data[0],
            channels: { call: "busy", chat: "available" },
          },
        ],
      }),
    ).toThrow()
  })

  it("accepts the public error shape", () => {
    expect(() =>
      advisorDirectoryErrorSchema.parse({
        error: {
          code: "ADVISOR_DIRECTORY_UNAVAILABLE",
          message: "Advisor directory is temporarily unavailable. Please try again shortly.",
        },
      }),
    ).not.toThrow()
  })

  it("rejects malformed public errors", () => {
    expect(() =>
      advisorDirectoryErrorSchema.parse({
        error: {
          code: "ADVISOR_DIRECTORY_UNAVAILABLE",
        },
      }),
    ).toThrow()
  })
})
