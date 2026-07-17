import { mkdirSync } from "node:fs"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import Database from "better-sqlite3"

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(__dirname, "..")
const dataDir = join(projectRoot, "data")
const seedPath = join(dataDir, "advisors.seed.json")
const databasePath = join(dataDir, "advisors.sqlite")

const CREATE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS advisors (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    avatar_path TEXT NULL,
    rate_per_minute_cents INTEGER NOT NULL
      CHECK (rate_per_minute_cents > 0),
    call_supported INTEGER NOT NULL
      CHECK (call_supported IN (0, 1)),
    chat_supported INTEGER NOT NULL
      CHECK (chat_supported IN (0, 1)),
    sort_order INTEGER NOT NULL UNIQUE,
    CHECK (call_supported = 1 OR chat_supported = 1)
  )
`

const UPSERT_SQL = `
  INSERT INTO advisors (
    id,
    name,
    avatar_path,
    rate_per_minute_cents,
    call_supported,
    chat_supported,
    sort_order
  ) VALUES (
    @id,
    @name,
    @avatar_path,
    @rate_per_minute_cents,
    @call_supported,
    @chat_supported,
    @sort_order
  )
  ON CONFLICT(id) DO UPDATE SET
    name = excluded.name,
    avatar_path = excluded.avatar_path,
    rate_per_minute_cents = excluded.rate_per_minute_cents,
    call_supported = excluded.call_supported,
    chat_supported = excluded.chat_supported,
    sort_order = excluded.sort_order
`

/**
 * @param {unknown} value
 * @param {string} field
 * @param {string} advisorId
 */
function assertNonEmptyString(value, field, advisorId) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Advisor ${advisorId}: ${field} must be a non-empty string`)
  }
}

/**
 * @param {unknown} advisor
 * @param {number} index
 */
function validateSeedAdvisor(advisor, index) {
  if (advisor === null || typeof advisor !== "object" || Array.isArray(advisor)) {
    throw new Error(`Seed entry at index ${index} must be an object`)
  }

  const record = /** @type {Record<string, unknown>} */ (advisor)
  const advisorId = typeof record.id === "string" ? record.id : String(index)

  assertNonEmptyString(record.id, "id", advisorId)
  assertNonEmptyString(record.name, "name", advisorId)

  if (record.avatarPath !== null && typeof record.avatarPath !== "string") {
    throw new Error(`Advisor ${advisorId}: avatarPath must be a string or null`)
  }

  if (
    typeof record.ratePerMinuteCents !== "number" ||
    !Number.isInteger(record.ratePerMinuteCents) ||
    record.ratePerMinuteCents <= 0
  ) {
    throw new Error(`Advisor ${advisorId}: ratePerMinuteCents must be a positive integer`)
  }

  if (typeof record.callSupported !== "boolean") {
    throw new Error(`Advisor ${advisorId}: callSupported must be a boolean`)
  }

  if (typeof record.chatSupported !== "boolean") {
    throw new Error(`Advisor ${advisorId}: chatSupported must be a boolean`)
  }

  if (!record.callSupported && !record.chatSupported) {
    throw new Error(`Advisor ${advisorId}: at least one channel must be supported`)
  }

  if (
    typeof record.sortOrder !== "number" ||
    !Number.isInteger(record.sortOrder) ||
    record.sortOrder <= 0
  ) {
    throw new Error(`Advisor ${advisorId}: sortOrder must be a positive integer`)
  }

  return {
    id: record.id.trim(),
    name: record.name.trim(),
    avatar_path:
      typeof record.avatarPath === "string" && record.avatarPath.trim().length > 0
        ? record.avatarPath.trim()
        : null,
    rate_per_minute_cents: record.ratePerMinuteCents,
    call_supported: record.callSupported ? 1 : 0,
    chat_supported: record.chatSupported ? 1 : 0,
    sort_order: record.sortOrder,
  }
}

function loadSeedAdvisors() {
  const raw = readFileSync(seedPath, "utf8")
  const parsed = JSON.parse(raw)

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("advisors.seed.json must contain a non-empty array")
  }

  const advisors = parsed.map(validateSeedAdvisor)
  const ids = new Set(advisors.map((advisor) => advisor.id))
  const sortOrders = new Set(advisors.map((advisor) => advisor.sort_order))

  if (ids.size !== advisors.length) {
    throw new Error("advisors.seed.json contains duplicate ids")
  }

  if (sortOrders.size !== advisors.length) {
    throw new Error("advisors.seed.json contains duplicate sortOrder values")
  }

  return advisors
}

function seedDatabase() {
  mkdirSync(dataDir, { recursive: true })

  const advisors = loadSeedAdvisors()
  const db = new Database(databasePath)

  try {
    db.pragma("journal_mode = DELETE")
    db.pragma("user_version = 1")
    db.exec(CREATE_TABLE_SQL)

    const upsert = db.prepare(UPSERT_SQL)
    const seedAll = db.transaction((rows) => {
      for (const row of rows) {
        upsert.run(row)
      }
    })

    seedAll(advisors)

    const count = db.prepare("SELECT COUNT(*) AS count FROM advisors").get().count
    console.log(`Seeded ${count} advisors into ${databasePath}`)
  } finally {
    db.close()
  }
}

try {
  seedDatabase()
} catch (error) {
  const message = error instanceof Error ? error.message : String(error)
  console.error(`Failed to seed advisors database: ${message}`)
  process.exitCode = 1
}
