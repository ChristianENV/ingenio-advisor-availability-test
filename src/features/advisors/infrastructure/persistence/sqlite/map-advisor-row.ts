import { createAdvisor, type Advisor } from "../../../domain/entities/advisor"

export type AdvisorSqliteRow = Readonly<{
  id: string
  name: string
  avatar_path: string | null
  rate_per_minute_cents: number
  call_supported: number
  chat_supported: number
}>

/**
 * Maps a persistence row into a domain Advisor through the domain factory so
 * SQLite values never leak past the infrastructure boundary.
 */
export function mapAdvisorSqliteRowToDomain(row: AdvisorSqliteRow): Advisor {
  return createAdvisor({
    id: row.id,
    name: row.name,
    avatarPath: row.avatar_path,
    ratePerMinuteCents: row.rate_per_minute_cents,
    supportedChannels: {
      call: row.call_supported === 1,
      chat: row.chat_supported === 1,
    },
  })
}
