import { supportsAtLeastOneChannel, type AdvisorSupportedChannels } from "../models/advisor-channel"
import { createAdvisorId, type AdvisorId } from "../value-objects/advisor-id"
import { createMoneyCents, type MoneyCents } from "../value-objects/money"

export type Advisor = Readonly<{
  id: AdvisorId
  name: string
  avatarPath: string | null
  ratePerMinuteCents: MoneyCents
  supportedChannels: AdvisorSupportedChannels
}>

export type CreateAdvisorInput = Readonly<{
  id: string | number
  name: string
  avatarPath?: string | null
  ratePerMinuteCents: number
  supportedChannels: AdvisorSupportedChannels
}>

function normalizeAdvisorName(name: string): string {
  return name.trim().replace(/\s+/g, " ")
}

/**
 * Creates an Advisor entity with normalized identity/name and validated rate
 * and channel support. Presence is intentionally not stored here because it is
 * a time-based availability snapshot.
 */
export function createAdvisor(input: CreateAdvisorInput): Advisor {
  const name = normalizeAdvisorName(input.name)

  if (name.length === 0) {
    throw new Error("Advisor name cannot be empty")
  }

  if (!supportsAtLeastOneChannel(input.supportedChannels)) {
    throw new Error("Advisor must support at least one channel")
  }

  return {
    id: createAdvisorId(input.id),
    name,
    avatarPath: input.avatarPath?.trim() || null,
    ratePerMinuteCents: createMoneyCents(input.ratePerMinuteCents),
    supportedChannels: {
      call: input.supportedChannels.call,
      chat: input.supportedChannels.chat,
    },
  }
}
