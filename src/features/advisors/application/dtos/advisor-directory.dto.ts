import type { ChannelAvailability, AdvisorPresence } from "../../domain/models/availability"
import type { AdvisorRefreshIntervalMs } from "../advisor-refresh-interval"

export type AdvisorDirectoryItemDto = Readonly<{
  id: string
  name: string
  avatarUrl: string | null
  ratePerMinuteCents: number
  presence: AdvisorPresence
  channels: Readonly<{
    call: ChannelAvailability
    chat: ChannelAvailability
  }>
}>

export type AdvisorDirectoryDto = Readonly<{
  data: readonly AdvisorDirectoryItemDto[]
  meta: Readonly<{
    generatedAt: string
    refreshIntervalMs: AdvisorRefreshIntervalMs
  }>
}>
