import type { AdvisorDirectoryResponse } from "../../contracts/advisor-directory.contract"
import { deriveAdvisorInitials } from "../format/derive-advisor-initials"
import { formatAdvisorRateAmount } from "../format/format-advisor-rate"
import type { AdvisorCardViewProps } from "../types/advisor-view"

export type AdvisorDirectoryContractItem = AdvisorDirectoryResponse["data"][number]

/**
 * Maps a validated BFF directory item into display-ready card props.
 * Offline advisors always surface unavailable channels and disabled actions.
 */
export function mapAdvisorDirectoryItemToCard(
  item: AdvisorDirectoryContractItem,
): AdvisorCardViewProps {
  const isOnline = item.presence === "online"
  const callAvailable = isOnline && item.channels.call === "available"
  const chatAvailable = isOnline && item.channels.chat === "available"
  const initials = deriveAdvisorInitials(item.name)

  return {
    id: item.id,
    name: item.name,
    avatar: {
      imageUrl: item.avatarUrl,
      imageAlt: `Portrait of ${item.name}`,
      initials,
    },
    presence: item.presence,
    rateAmountLabel: formatAdvisorRateAmount(item.ratePerMinuteCents),
    rateUnitLabel: "/ min",
    callStatus: {
      label: callAvailable ? "Call available" : "Call unavailable",
      available: callAvailable,
    },
    chatStatus: {
      label: chatAvailable ? "Chat available" : "Chat unavailable",
      available: chatAvailable,
    },
    callAction: {
      label: callAvailable ? "CALL NOW" : "CALL LATER",
      disabled: !callAvailable,
    },
    chatAction: {
      label: chatAvailable ? "CHAT NOW" : "CHAT LATER",
      disabled: !chatAvailable,
    },
  }
}
