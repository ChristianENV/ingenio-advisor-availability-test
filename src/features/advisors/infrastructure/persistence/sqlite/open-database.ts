import Database from "better-sqlite3"

import { assertAdvisorsDatabaseExists, resolveAdvisorsDatabasePath } from "./database-path"

export type SqliteDatabase = Database.Database

export type OpenAdvisorsSqliteDatabaseOptions = Readonly<{
  /**
   * Absolute path to the SQLite file. Defaults to `data/advisors.sqlite`
   * under the current working directory.
   */
  databasePath?: string
  /**
   * When true (default), opens the file read-only and requires it to exist.
   * Seed scripts open writable connections separately.
   */
  readonly?: boolean
}>

/**
 * Opens the advisors SQLite database. Runtime reads default to read-only with
 * `fileMustExist` so the application never creates or mutates the committed
 * database file.
 */
export function openAdvisorsSqliteDatabase(
  options: OpenAdvisorsSqliteDatabaseOptions = {},
): SqliteDatabase {
  const databasePath = options.databasePath ?? resolveAdvisorsDatabasePath()
  const readonly = options.readonly ?? true

  if (readonly) {
    assertAdvisorsDatabaseExists(databasePath)
  }

  return new Database(databasePath, {
    readonly,
    fileMustExist: true,
  })
}
