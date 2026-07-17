import { describe, expect, it } from "vitest"

import { createAdvisor } from "../../domain/entities/advisor"
import { createAvailabilitySnapshot } from "../../domain/models/availability"
import type { AdvisorRepository } from "../ports/advisor-repository"
import type { AvailabilityProvider } from "../ports/availability-provider"
import type { Clock } from "../ports/clock"
import { ADVISOR_REFRESH_INTERVAL_MS } from "../advisor-refresh-interval"
import { createGetAdvisorDirectory } from "./get-advisor-directory"

function createAdvisorFixture(
  id: string,
  name: string,
  channels: { call: boolean; chat: boolean } = { call: true, chat: true },
) {
  return createAdvisor({
    id,
    name,
    avatarPath: null,
    ratePerMinuteCents: 100,
    supportedChannels: channels,
  })
}

describe("createGetAdvisorDirectory", () => {
  it("loads advisors, uses the clock, requests snapshots, and preserves order", async () => {
    const advisors = [createAdvisorFixture("1", "First"), createAdvisorFixture("2", "Second")]
    const observedAt = new Date("2026-07-17T10:00:00.000Z")
    let listed = false
    let snapshotRequest: { count: number; at: Date | null } = { count: 0, at: null }

    const advisorRepository: AdvisorRepository = {
      async list() {
        listed = true
        return advisors
      },
    }

    const availabilityProvider: AvailabilityProvider = {
      async getSnapshots(received, at) {
        snapshotRequest = { count: received.length, at }
        return received.map((advisor) =>
          createAvailabilitySnapshot({
            advisorId: advisor.id,
            presence: "online",
            observedAt: at,
            channels: { call: "available", chat: "unavailable" },
          }),
        )
      },
    }

    const clock: Clock = {
      now() {
        return observedAt
      },
    }

    const getDirectory = createGetAdvisorDirectory({
      advisorRepository,
      availabilityProvider,
      clock,
    })

    const result = await getDirectory()

    expect(listed).toBe(true)
    expect(snapshotRequest).toEqual({ count: 2, at: observedAt })
    expect(result.data.map((item) => item.id)).toEqual(["1", "2"])
    expect(result.meta.generatedAt).toBe(observedAt.toISOString())
    expect(result.meta.refreshIntervalMs).toBe(ADVISOR_REFRESH_INTERVAL_MS)
  })

  it("joins snapshots by advisorId rather than array index", async () => {
    const advisors = [createAdvisorFixture("1", "First"), createAdvisorFixture("2", "Second")]

    const getDirectory = createGetAdvisorDirectory({
      advisorRepository: {
        async list() {
          return advisors
        },
      },
      availabilityProvider: {
        async getSnapshots(received, observedAt) {
          return [
            createAvailabilitySnapshot({
              advisorId: received[1]!.id,
              presence: "offline",
              observedAt,
              channels: { call: "unavailable", chat: "unavailable" },
            }),
            createAvailabilitySnapshot({
              advisorId: received[0]!.id,
              presence: "online",
              observedAt,
              channels: { call: "available", chat: "available" },
            }),
          ]
        },
      },
      clock: {
        now() {
          return new Date("2026-07-17T10:00:00.000Z")
        },
      },
    })

    const result = await getDirectory()

    expect(result.data[0]).toMatchObject({
      id: "1",
      presence: "online",
      channels: { call: "available", chat: "available" },
    })
    expect(result.data[1]).toMatchObject({
      id: "2",
      presence: "offline",
      channels: { call: "unavailable", chat: "unavailable" },
    })
  })

  it("rejects duplicate availability snapshots", async () => {
    const advisors = [createAdvisorFixture("1", "First")]

    const getDirectory = createGetAdvisorDirectory({
      advisorRepository: {
        async list() {
          return advisors
        },
      },
      availabilityProvider: {
        async getSnapshots(received, observedAt) {
          const snapshot = createAvailabilitySnapshot({
            advisorId: received[0]!.id,
            presence: "online",
            observedAt,
            channels: { call: "available", chat: "available" },
          })
          return [snapshot, snapshot]
        },
      },
      clock: {
        now() {
          return new Date("2026-07-17T10:00:00.000Z")
        },
      },
    })

    await expect(getDirectory()).rejects.toThrow(/duplicate/i)
  })

  it("rejects missing availability snapshots", async () => {
    const advisors = [createAdvisorFixture("1", "First"), createAdvisorFixture("2", "Second")]

    const getDirectory = createGetAdvisorDirectory({
      advisorRepository: {
        async list() {
          return advisors
        },
      },
      availabilityProvider: {
        async getSnapshots(received, observedAt) {
          return [
            createAvailabilitySnapshot({
              advisorId: received[0]!.id,
              presence: "online",
              observedAt,
              channels: { call: "available", chat: "available" },
            }),
          ]
        },
      },
      clock: {
        now() {
          return new Date("2026-07-17T10:00:00.000Z")
        },
      },
    })

    await expect(getDirectory()).rejects.toThrow(/missing/i)
  })

  it("does not mutate arrays returned by ports", async () => {
    const advisors = Object.freeze([Object.freeze(createAdvisorFixture("1", "First"))])
    const snapshots = Object.freeze([
      Object.freeze(
        createAvailabilitySnapshot({
          advisorId: advisors[0]!.id,
          presence: "online",
          observedAt: new Date("2026-07-17T10:00:00.000Z"),
          channels: { call: "available", chat: "available" },
        }),
      ),
    ])

    const getDirectory = createGetAdvisorDirectory({
      advisorRepository: {
        async list() {
          return advisors
        },
      },
      availabilityProvider: {
        async getSnapshots() {
          return snapshots
        },
      },
      clock: {
        now() {
          return new Date("2026-07-17T10:00:00.000Z")
        },
      },
    })

    await expect(getDirectory()).resolves.toBeDefined()
    expect(Object.isFrozen(advisors)).toBe(true)
    expect(Object.isFrozen(snapshots)).toBe(true)
  })

  it("returns an empty directory when the repository has no advisors", async () => {
    const getDirectory = createGetAdvisorDirectory({
      advisorRepository: {
        async list() {
          return []
        },
      },
      availabilityProvider: {
        async getSnapshots() {
          return []
        },
      },
      clock: {
        now() {
          return new Date("2026-07-17T10:00:00.000Z")
        },
      },
    })

    const result = await getDirectory()

    expect(result.data).toEqual([])
    expect(result.meta.refreshIntervalMs).toBe(ADVISOR_REFRESH_INTERVAL_MS)
  })
})
