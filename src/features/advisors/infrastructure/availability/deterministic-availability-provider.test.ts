import { describe, expect, it } from "vitest"

import { createAdvisor } from "../../domain/entities/advisor"
import type { Advisor } from "../../domain/entities/advisor"
import { ADVISOR_REFRESH_INTERVAL_MS } from "../../application/advisor-refresh-interval"
import { createDeterministicAvailabilityProvider } from "./deterministic-availability-provider"

function createRoster(): Advisor[] {
  return [
    createAdvisor({
      id: "1",
      name: "Advisor Laura",
      avatarPath: "/advisors/laura.png",
      ratePerMinuteCents: 499,
      supportedChannels: { call: true, chat: false },
    }),
    createAdvisor({
      id: "2",
      name: "Miss Elisabeth",
      avatarPath: "/advisors/elisabeth.png",
      ratePerMinuteCents: 799,
      supportedChannels: { call: true, chat: false },
    }),
    createAdvisor({
      id: "3",
      name: "Advisor Jada",
      avatarPath: "/advisors/jada.png",
      ratePerMinuteCents: 249,
      supportedChannels: { call: true, chat: false },
    }),
    createAdvisor({
      id: "4",
      name: "RexFrederick",
      avatarPath: "/advisors/rex.png",
      ratePerMinuteCents: 425,
      supportedChannels: { call: true, chat: true },
    }),
    createAdvisor({
      id: "5",
      name: "Sophia Lang",
      avatarPath: null,
      ratePerMinuteCents: 550,
      supportedChannels: { call: false, chat: true },
    }),
    createAdvisor({
      id: "6",
      name: "Marcus Hale",
      avatarPath: null,
      ratePerMinuteCents: 375,
      supportedChannels: { call: true, chat: true },
    }),
    createAdvisor({
      id: "7",
      name: "Priya Nair",
      avatarPath: null,
      ratePerMinuteCents: 625,
      supportedChannels: { call: true, chat: false },
    }),
    createAdvisor({
      id: "8",
      name: "Noah Bennett",
      avatarPath: null,
      ratePerMinuteCents: 399,
      supportedChannels: { call: false, chat: true },
    }),
    createAdvisor({
      id: "9",
      name: "Clara Winslow",
      avatarPath: null,
      ratePerMinuteCents: 450,
      supportedChannels: { call: true, chat: true },
    }),
    createAdvisor({
      id: "10",
      name: "Diego Morales",
      avatarPath: null,
      ratePerMinuteCents: 599,
      supportedChannels: { call: true, chat: true },
    }),
    createAdvisor({
      id: "11",
      name: "Amelia Croft",
      avatarPath: null,
      ratePerMinuteCents: 299,
      supportedChannels: { call: true, chat: true },
    }),
    createAdvisor({
      id: "12",
      name: "Jonah Pierce",
      avatarPath: null,
      ratePerMinuteCents: 850,
      supportedChannels: { call: true, chat: true },
    }),
  ]
}

function summarize(
  snapshots: Awaited<
    ReturnType<ReturnType<typeof createDeterministicAvailabilityProvider>["getSnapshots"]>
  >,
) {
  return snapshots.map((snapshot) => ({
    advisorId: snapshot.advisorId,
    presence: snapshot.presence,
    channels: snapshot.channels,
  }))
}

describe("createDeterministicAvailabilityProvider", () => {
  const provider = createDeterministicAvailabilityProvider()
  const roster = createRoster()
  const bucketStart = new Date(1_721_203_200_000)

  it("returns identical snapshots for two calls inside the same bucket", async () => {
    const first = await provider.getSnapshots(roster, bucketStart)
    const second = await provider.getSnapshots(
      roster,
      new Date(bucketStart.getTime() + ADVISOR_REFRESH_INTERVAL_MS - 1),
    )

    expect(summarize(first)).toEqual(summarize(second))
  })

  it("uses a 30-second bucket boundary", async () => {
    const inside = await provider.getSnapshots(roster, bucketStart)
    const nextBucket = await provider.getSnapshots(
      roster,
      new Date(bucketStart.getTime() + ADVISOR_REFRESH_INTERVAL_MS),
    )

    expect(summarize(inside)).not.toEqual(summarize(nextBucket))
  })

  it("can change at least one advisor when the bucket advances", async () => {
    const current = summarize(await provider.getSnapshots(roster, bucketStart))
    const next = summarize(
      await provider.getSnapshots(
        roster,
        new Date(bucketStart.getTime() + ADVISOR_REFRESH_INTERVAL_MS),
      ),
    )

    const changed = current.some((snapshot, index) => {
      return JSON.stringify(snapshot) !== JSON.stringify(next[index])
    })

    expect(changed).toBe(true)
  })

  it("returns exactly one snapshot per advisor and does not mutate the roster", async () => {
    const frozenRoster = Object.freeze(roster.map((advisor) => Object.freeze({ ...advisor })))
    const before = JSON.stringify(frozenRoster)
    const snapshots = await provider.getSnapshots(frozenRoster, bucketStart)

    expect(snapshots).toHaveLength(frozenRoster.length)
    expect(new Set(snapshots.map((snapshot) => snapshot.advisorId)).size).toBe(frozenRoster.length)
    expect(JSON.stringify(frozenRoster)).toBe(before)
  })

  it("produces a valid online/offline mix for the roster", async () => {
    let mixed = false

    for (let offset = 0; offset < 16; offset += 1) {
      const snapshots = await provider.getSnapshots(
        roster,
        new Date(bucketStart.getTime() + offset * ADVISOR_REFRESH_INTERVAL_MS),
      )
      const online = snapshots.filter((snapshot) => snapshot.presence === "online").length
      const offline = snapshots.filter((snapshot) => snapshot.presence === "offline").length

      if (online > 0 && offline > 0) {
        mixed = true
        break
      }
    }

    expect(mixed).toBe(true)
  })

  it("keeps both channels unavailable for offline advisors", async () => {
    const snapshots = await provider.getSnapshots(roster, bucketStart)

    for (const snapshot of snapshots) {
      if (snapshot.presence === "offline") {
        expect(snapshot.channels).toEqual({ call: "unavailable", chat: "unavailable" })
      }
    }
  })

  it("keeps unsupported channels unavailable", async () => {
    const snapshots = await provider.getSnapshots(roster, bucketStart)
    const byId = new Map(
      snapshots.map((snapshot) => [String(snapshot.advisorId), snapshot] as const),
    )

    expect(byId.get("1")?.channels.chat).toBe("unavailable")
    expect(byId.get("5")?.channels.call).toBe("unavailable")
    expect(byId.get("8")?.channels.call).toBe("unavailable")
  })

  it("only emits domain union values for presence and channels", async () => {
    const snapshots = await provider.getSnapshots(roster, bucketStart)
    const presenceValues = new Set(["online", "offline"])
    const channelValues = new Set(["available", "unavailable"])

    for (const snapshot of snapshots) {
      expect(presenceValues.has(snapshot.presence)).toBe(true)
      expect(channelValues.has(snapshot.channels.call)).toBe(true)
      expect(channelValues.has(snapshot.channels.chat)).toBe(true)
    }
  })
})
