import type { AvailabilityProvider } from "../../application/ports/availability-provider"
import { ADVISOR_REFRESH_INTERVAL_MS } from "../../application/advisor-refresh-interval"
import {
  createAvailabilitySnapshot,
  type AdvisorPresence,
  type ChannelAvailability,
} from "../../domain/models/availability"

/**
 * FNV-1a 32-bit hash for small deterministic seeds. Used so availability can
 * change per 30-second bucket without randomness or persistence.
 */
function hashSeed(input: string): number {
  let hash = 2_166_136_261

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index)
    hash = Math.imul(hash, 16_777_619)
  }

  return hash >>> 0
}

function resolvePresence(seedHash: number): AdvisorPresence {
  return seedHash % 4 === 0 ? "offline" : "online"
}

function resolveChannelAvailability(
  seedHash: number,
  shift: number,
  supported: boolean,
  presence: AdvisorPresence,
): ChannelAvailability {
  if (presence === "offline" || !supported) {
    return "unavailable"
  }

  return (seedHash >>> shift) % 3 === 0 ? "unavailable" : "available"
}

/**
 * Deterministic availability based on advisor id and 30-second time buckets.
 * The same advisor receives the same snapshot within a bucket and may change in
 * the next bucket to simulate refresh without Math.random or SQLite writes.
 */
export function createDeterministicAvailabilityProvider(): AvailabilityProvider {
  return {
    async getSnapshots(advisors, observedAt) {
      const bucket = Math.floor(observedAt.getTime() / ADVISOR_REFRESH_INTERVAL_MS)

      return advisors.map((advisor) => {
        const seedHash = hashSeed(`${advisor.id}:${bucket}`)
        const presence = resolvePresence(seedHash)

        return createAvailabilitySnapshot({
          advisorId: advisor.id,
          presence,
          observedAt,
          channels: {
            call: resolveChannelAvailability(seedHash, 8, advisor.supportedChannels.call, presence),
            chat: resolveChannelAvailability(
              seedHash,
              16,
              advisor.supportedChannels.chat,
              presence,
            ),
          },
        })
      })
    },
  }
}
