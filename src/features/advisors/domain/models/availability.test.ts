import { describe, expect, it } from "vitest"

import { createAdvisorId } from "../value-objects/advisor-id"
import { createAvailabilitySnapshot } from "./availability"

describe("createAvailabilitySnapshot", () => {
  const advisorId = createAdvisorId("1")
  const observedAt = new Date("2026-07-17T08:00:00.000Z")

  it("allows online advisors to expose available channels", () => {
    const snapshot = createAvailabilitySnapshot({
      advisorId,
      presence: "online",
      observedAt,
      channels: { call: "available", chat: "unavailable" },
    })

    expect(snapshot.presence).toBe("online")
    expect(snapshot.channels).toEqual({ call: "available", chat: "unavailable" })
  })

  it("forces call and chat to unavailable when the advisor is offline", () => {
    const snapshot = createAvailabilitySnapshot({
      advisorId,
      presence: "offline",
      observedAt,
      channels: { call: "available", chat: "available" },
    })

    expect(snapshot.presence).toBe("offline")
    expect(snapshot.channels).toEqual({ call: "unavailable", chat: "unavailable" })
  })

  it("preserves unavailable channels for online advisors when provided", () => {
    const snapshot = createAvailabilitySnapshot({
      advisorId,
      presence: "online",
      observedAt,
      channels: { call: "unavailable", chat: "unavailable" },
    })

    expect(snapshot.channels).toEqual({ call: "unavailable", chat: "unavailable" })
  })

  it("preserves advisorId and observedAt", () => {
    const snapshot = createAvailabilitySnapshot({
      advisorId,
      presence: "online",
      observedAt,
      channels: { call: "available", chat: "available" },
    })

    expect(snapshot.advisorId).toBe(advisorId)
    expect(snapshot.observedAt.toISOString()).toBe(observedAt.toISOString())
    expect(snapshot.observedAt).not.toBe(observedAt)
  })
})
