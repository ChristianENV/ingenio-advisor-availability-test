import type { Advisor } from "../../domain/entities/advisor"
import type { AvailabilitySnapshot } from "../../domain/models/availability"
import type { AdvisorId } from "../../domain/value-objects/advisor-id"
import type { AdvisorDirectoryDto, AdvisorDirectoryItemDto } from "../dtos/advisor-directory.dto"
import type { AdvisorRepository } from "../ports/advisor-repository"
import type { AvailabilityProvider } from "../ports/availability-provider"
import type { Clock } from "../ports/clock"
import { ADVISOR_REFRESH_INTERVAL_MS } from "../advisor-refresh-interval"

export type GetAdvisorDirectoryDependencies = Readonly<{
  advisorRepository: AdvisorRepository
  availabilityProvider: AvailabilityProvider
  clock: Clock
}>

export type GetAdvisorDirectory = () => Promise<AdvisorDirectoryDto>

function buildSnapshotMap(
  advisors: readonly Advisor[],
  snapshots: readonly AvailabilitySnapshot[],
): ReadonlyMap<AdvisorId, AvailabilitySnapshot> {
  const expectedAdvisorIds = new Set(advisors.map((advisor) => advisor.id))
  const snapshotMap = new Map<AdvisorId, AvailabilitySnapshot>()

  for (const snapshot of snapshots) {
    if (!expectedAdvisorIds.has(snapshot.advisorId)) {
      throw new Error(`Availability snapshot references unknown advisor: ${snapshot.advisorId}`)
    }

    if (snapshotMap.has(snapshot.advisorId)) {
      throw new Error(`Duplicate availability snapshot for advisor: ${snapshot.advisorId}`)
    }

    snapshotMap.set(snapshot.advisorId, snapshot)
  }

  for (const advisor of advisors) {
    if (!snapshotMap.has(advisor.id)) {
      throw new Error(`Missing availability snapshot for advisor: ${advisor.id}`)
    }
  }

  return snapshotMap
}

function toDirectoryItem(
  advisor: Advisor,
  snapshot: AvailabilitySnapshot,
): AdvisorDirectoryItemDto {
  return {
    id: advisor.id,
    name: advisor.name,
    avatarUrl: advisor.avatarPath,
    ratePerMinuteCents: advisor.ratePerMinuteCents,
    presence: snapshot.presence,
    channels: {
      call: snapshot.channels.call,
      chat: snapshot.channels.chat,
    },
  }
}

/**
 * Creates the advisor directory use case. It coordinates repository data,
 * clock-derived snapshot time, availability lookup, and serializable DTO
 * mapping while preserving repository order.
 */
export function createGetAdvisorDirectory({
  advisorRepository,
  availabilityProvider,
  clock,
}: GetAdvisorDirectoryDependencies): GetAdvisorDirectory {
  return async function getAdvisorDirectory() {
    const advisors = await advisorRepository.list()
    const generatedAt = clock.now()
    const snapshots = await availabilityProvider.getSnapshots(advisors, generatedAt)
    const snapshotMap = buildSnapshotMap(advisors, snapshots)

    return {
      data: advisors.map((advisor) => toDirectoryItem(advisor, snapshotMap.get(advisor.id)!)),
      meta: {
        generatedAt: generatedAt.toISOString(),
        refreshIntervalMs: ADVISOR_REFRESH_INTERVAL_MS,
      },
    }
  }
}
