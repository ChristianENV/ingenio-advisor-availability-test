import { existsSync } from "node:fs"
import { join } from "node:path"

const DATABASE_FILE_NAME = "advisors.sqlite"

/**
 * Resolves the committed SQLite database under the project `data/` directory.
 * Uses `process.cwd()` because Next.js and seed scripts run from the repo root.
 */
export function resolveAdvisorsDatabasePath(projectRoot: string = process.cwd()): string {
  return join(projectRoot, "data", DATABASE_FILE_NAME)
}

export function assertAdvisorsDatabaseExists(databasePath: string): void {
  if (!existsSync(databasePath)) {
    throw new Error(`Advisor database not found at ${databasePath}. Run \`pnpm db:seed\` first.`)
  }
}
