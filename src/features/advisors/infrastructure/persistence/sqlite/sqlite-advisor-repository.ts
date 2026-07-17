import type { AdvisorRepository } from "../../../application/ports/advisor-repository"
import { resolveAdvisorsDatabasePath } from "./database-path"
import { mapAdvisorSqliteRowToDomain, type AdvisorSqliteRow } from "./map-advisor-row"
import { openAdvisorsSqliteDatabase, type SqliteDatabase } from "./open-database"

const LIST_ADVISORS_SQL = `
  SELECT
    id,
    name,
    avatar_path,
    rate_per_minute_cents,
    call_supported,
    chat_supported
  FROM advisors
  ORDER BY sort_order ASC
`

export type CreateSqliteAdvisorRepositoryOptions = Readonly<{
  /**
   * Existing database connection. When provided, the repository does not own
   * or close the connection.
   */
  database?: SqliteDatabase
  /** Absolute SQLite path used when `database` is omitted. */
  databasePath?: string
}>

function listAdvisors(database: SqliteDatabase) {
  const rows = database.prepare(LIST_ADVISORS_SQL).all() as AdvisorSqliteRow[]
  return rows.map(mapAdvisorSqliteRowToDomain)
}

/**
 * Creates a read-only AdvisorRepository backed by the committed SQLite file.
 * Accepts an injected connection or path so future tests can supply fixtures
 * without changing callers. When no connection is injected, each `list()` call
 * opens a read-only `fileMustExist` connection and closes it afterward so the
 * application never holds a writable handle.
 */
export function createSqliteAdvisorRepository(
  options: CreateSqliteAdvisorRepositoryOptions = {},
): AdvisorRepository {
  const injectedDatabase = options.database
  const databasePath = options.databasePath ?? resolveAdvisorsDatabasePath()

  return {
    async list() {
      if (injectedDatabase) {
        try {
          return listAdvisors(injectedDatabase)
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error)
          throw new Error(`Failed to list advisors from SQLite: ${message}`, {
            cause: error,
          })
        }
      }

      const database = openAdvisorsSqliteDatabase({
        databasePath,
        readonly: true,
      })

      try {
        return listAdvisors(database)
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        throw new Error(`Failed to list advisors from SQLite: ${message}`, {
          cause: error,
        })
      } finally {
        database.close()
      }
    },
  }
}
