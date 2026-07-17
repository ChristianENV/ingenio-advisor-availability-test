import { describe, expect, it } from "vitest"

import type { AdvisorDirectoryContractItem } from "./map-advisor-directory-item-to-card"
import { mapAdvisorDirectoryItemToCard } from "./map-advisor-directory-item-to-card"

function createItem(
  overrides: Partial<AdvisorDirectoryContractItem> = {},
): AdvisorDirectoryContractItem {
  return {
    id: "1",
    name: "Advisor Laura",
    avatarUrl: "/advisors/laura.png",
    ratePerMinuteCents: 499,
    presence: "online",
    channels: {
      call: "available",
      chat: "unavailable",
    },
    ...overrides,
  }
}

describe("mapAdvisorDirectoryItemToCard", () => {
  it("maps an online advisor with call available", () => {
    const card = mapAdvisorDirectoryItemToCard(
      createItem({
        channels: { call: "available", chat: "unavailable" },
      }),
    )

    expect(card.presence).toBe("online")
    expect(card.callStatus).toEqual({ label: "Call available", available: true })
    expect(card.callAction).toEqual({ label: "CALL NOW", disabled: false })
    expect(card.chatStatus.available).toBe(false)
    expect(card.chatAction.disabled).toBe(true)
  })

  it("maps an online advisor with chat available", () => {
    const card = mapAdvisorDirectoryItemToCard(
      createItem({
        id: "4",
        name: "RexFrederick",
        channels: { call: "unavailable", chat: "available" },
      }),
    )

    expect(card.chatStatus).toEqual({ label: "Chat available", available: true })
    expect(card.chatAction).toEqual({ label: "CHAT NOW", disabled: false })
    expect(card.callAction.disabled).toBe(true)
  })

  it("disables both channels when the advisor is offline", () => {
    const card = mapAdvisorDirectoryItemToCard(
      createItem({
        presence: "offline",
        channels: { call: "available", chat: "available" },
      }),
    )

    expect(card.presence).toBe("offline")
    expect(card.callStatus.available).toBe(false)
    expect(card.chatStatus.available).toBe(false)
    expect(card.callAction).toEqual({ label: "CALL LATER", disabled: true })
    expect(card.chatAction).toEqual({ label: "CHAT LATER", disabled: true })
  })

  it("disables the matching action when a channel is unavailable", () => {
    const card = mapAdvisorDirectoryItemToCard(
      createItem({
        channels: { call: "unavailable", chat: "unavailable" },
      }),
    )

    expect(card.callAction.disabled).toBe(true)
    expect(card.chatAction.disabled).toBe(true)
    expect(card.callStatus.label).toBe("Call unavailable")
    expect(card.chatStatus.label).toBe("Chat unavailable")
  })

  it("keeps initials fallback when avatarUrl is null", () => {
    const card = mapAdvisorDirectoryItemToCard(
      createItem({
        name: "Sophia Lang",
        avatarUrl: null,
      }),
    )

    expect(card.avatar.imageUrl).toBeNull()
    expect(card.avatar.initials).toBe("SL")
    expect(card.avatar.imageAlt).toBe("Portrait of Sophia Lang")
  })

  it("derives the rate label from integer cents", () => {
    const card = mapAdvisorDirectoryItemToCard(createItem({ ratePerMinuteCents: 249 }))

    expect(card.rateAmountLabel).toBe("$2.49")
    expect(card.rateUnitLabel).toBe("/ min")
  })

  it("does not mutate the source directory item", () => {
    const item = createItem({
      channels: { call: "available", chat: "available" },
    })
    const frozen = structuredClone(item)

    mapAdvisorDirectoryItemToCard(item)

    expect(item).toEqual(frozen)
  })
})
