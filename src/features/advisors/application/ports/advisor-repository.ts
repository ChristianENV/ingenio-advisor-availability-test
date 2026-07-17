import type { Advisor } from "../../domain/entities/advisor"

/**
 * Port for loading advisor records. Implementations may use SQLite, HTTP, or
 * fixtures later, but callers only depend on domain entities.
 */
export type AdvisorRepository = Readonly<{
  list(): Promise<readonly Advisor[]>
}>
