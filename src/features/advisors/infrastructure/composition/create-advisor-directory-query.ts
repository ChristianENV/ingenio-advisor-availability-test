import { createGetAdvisorDirectory } from "../../application/use-cases/get-advisor-directory"
import type { GetAdvisorDirectory } from "../../application/use-cases/get-advisor-directory"
import { createDeterministicAvailabilityProvider } from "../availability/deterministic-availability-provider"
import { createSystemClock } from "../clock/system-clock"
import { openAdvisorsSqliteDatabase } from "../persistence/sqlite/open-database"
import { createSqliteAdvisorRepository } from "../persistence/sqlite/sqlite-advisor-repository"

/**
 * Server-only composition root for the advisor directory use case. Opens a
 * read-only SQLite connection per invocation, wires infrastructure adapters,
 * and closes the connection before returning.
 */
export function createAdvisorDirectoryQuery(): GetAdvisorDirectory {
  const availabilityProvider = createDeterministicAvailabilityProvider()
  const clock = createSystemClock()

  return async function getAdvisorDirectory() {
    const database = openAdvisorsSqliteDatabase({ readonly: true })

    try {
      const advisorRepository = createSqliteAdvisorRepository({ database })
      const runGetAdvisorDirectory = createGetAdvisorDirectory({
        advisorRepository,
        availabilityProvider,
        clock,
      })

      return await runGetAdvisorDirectory()
    } finally {
      database.close()
    }
  }
}
