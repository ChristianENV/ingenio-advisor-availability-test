import { createHash } from "node:crypto"
import { readFileSync, statSync } from "node:fs"

import { afterEach, describe, expect, it } from "vitest"

import { resolveAdvisorsDatabasePath } from "./database-path"
import { openAdvisorsSqliteDatabase } from "./open-database"
import { createSqliteAdvisorRepository } from "./sqlite-advisor-repository"

function hashDatabaseFile(databasePath: string): string {
  return createHash("sha256").update(readFileSync(databasePath)).digest("hex")
}

describe("sqlite advisor repository integration", () => {
  const databasePath = resolveAdvisorsDatabasePath()
  let closeables: Array<{ close: () => void }> = []

  afterEach(() => {
    for (const closeable of closeables) {
      closeable.close()
    }
    closeables = []
  })

  it("reads the committed database and maps twelve ordered advisors", async () => {
    const beforeHash = hashDatabaseFile(databasePath)
    const beforeMtimeMs = statSync(databasePath).mtimeMs

    const database = openAdvisorsSqliteDatabase({
      databasePath,
      readonly: true,
    })
    closeables.push(database)

    try {
      const repository = createSqliteAdvisorRepository({ database })
      const advisors = await repository.list()

      expect(advisors).toHaveLength(12)
      expect(advisors.map((advisor) => advisor.id)).toEqual([
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
      ])
      expect(new Set(advisors.map((advisor) => advisor.id)).size).toBe(12)

      for (const advisor of advisors) {
        expect(Number.isInteger(advisor.ratePerMinuteCents)).toBe(true)
        expect(advisor.ratePerMinuteCents).toBeGreaterThan(0)
      }

      const laura = advisors.find((advisor) => advisor.id === "1")
      const sophia = advisors.find((advisor) => advisor.id === "5")

      expect(laura).toMatchObject({
        name: "Advisor Laura",
        avatarPath: "/advisors/laura.png",
        supportedChannels: { call: true, chat: false },
      })
      expect(sophia).toMatchObject({
        name: "Sophia Lang",
        avatarPath: null,
        supportedChannels: { call: false, chat: true },
      })
    } finally {
      database.close()
      closeables = closeables.filter((entry) => entry !== database)
    }

    expect(hashDatabaseFile(databasePath)).toBe(beforeHash)
    expect(statSync(databasePath).mtimeMs).toBe(beforeMtimeMs)
  })

  it("opens and closes its own connection when none is injected", async () => {
    const repository = createSqliteAdvisorRepository({ databasePath })
    const advisors = await repository.list()

    expect(advisors).toHaveLength(12)
  })
})
