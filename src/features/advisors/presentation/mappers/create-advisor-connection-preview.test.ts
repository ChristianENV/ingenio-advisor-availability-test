import { describe, expect, it } from "vitest"

import type { AdvisorCardViewProps } from "../types/advisor-view"
import { createAdvisorConnectionPreview } from "./create-advisor-connection-preview"

function createCard(overrides: Partial<AdvisorCardViewProps> = {}): AdvisorCardViewProps {
  return {
    id: "1",
    name: "Advisor Laura",
    avatar: {
      imageUrl: "/advisors/laura.png",
      imageAlt: "Portrait of Advisor Laura",
      initials: "AL",
    },
    presence: "online",
    rateAmountLabel: "$4.99",
    rateUnitLabel: "/ min",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat unavailable", available: false },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT LATER", disabled: true },
    ...overrides,
  }
}

describe("createAdvisorConnectionPreview", () => {
  it("maps a call preview from display-ready card props", () => {
    expect(createAdvisorConnectionPreview(createCard(), "call")).toEqual({
      advisorId: "1",
      advisorName: "Advisor Laura",
      avatarUrl: "/advisors/laura.png",
      initials: "AL",
      formattedRate: "$4.99 / min",
      channel: "call",
    })
  })

  it("maps a chat preview and keeps a null avatar for initials fallback", () => {
    const preview = createAdvisorConnectionPreview(
      createCard({
        avatar: {
          imageUrl: null,
          imageAlt: "Portrait of Advisor Laura",
          initials: "AL",
        },
      }),
      "chat",
    )

    expect(preview.channel).toBe("chat")
    expect(preview.avatarUrl).toBeNull()
    expect(preview.initials).toBe("AL")
  })
})
