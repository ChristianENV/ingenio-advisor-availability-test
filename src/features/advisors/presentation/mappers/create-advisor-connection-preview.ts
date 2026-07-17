import type { AdvisorCardViewProps } from "../types/advisor-view"

export type AdvisorConnectionChannel = "call" | "chat"

export type AdvisorConnectionPreview = {
  advisorId: string
  advisorName: string
  avatarUrl: string | null
  initials: string
  formattedRate: string
  channel: AdvisorConnectionChannel
}

/** Builds a stable presentation snapshot for the local Call/Chat demo dialog. */
export function createAdvisorConnectionPreview(
  card: AdvisorCardViewProps,
  channel: AdvisorConnectionChannel,
): AdvisorConnectionPreview {
  return {
    advisorId: card.id,
    advisorName: card.name,
    avatarUrl: card.avatar.imageUrl,
    initials: card.avatar.initials,
    formattedRate: `${card.rateAmountLabel} ${card.rateUnitLabel}`.trim(),
    channel,
  }
}
