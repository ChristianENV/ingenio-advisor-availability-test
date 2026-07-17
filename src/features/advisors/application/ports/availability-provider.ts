import type { Advisor } from "../../domain/entities/advisor"
import type { AvailabilitySnapshot } from "../../domain/models/availability"

/**
 * Resolves availability for a given advisor set at a specific instant. The
 * provider is intentionally independent from SQLite, HTTP, and timers.
 */
export type AvailabilityProvider = Readonly<{
  getSnapshots(
    advisors: readonly Advisor[],
    observedAt: Date,
  ): Promise<readonly AvailabilitySnapshot[]>
}>
