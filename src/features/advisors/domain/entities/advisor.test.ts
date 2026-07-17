import { describe, expect, it } from "vitest"

import { createAdvisor } from "./advisor"

describe("createAdvisor", () => {
  it("creates a valid advisor", () => {
    const advisor = createAdvisor({
      id: "1",
      name: "Advisor Laura",
      avatarPath: "/advisors/laura.png",
      ratePerMinuteCents: 499,
      supportedChannels: { call: true, chat: false },
    })

    expect(advisor).toMatchObject({
      id: "1",
      name: "Advisor Laura",
      avatarPath: "/advisors/laura.png",
      ratePerMinuteCents: 499,
      supportedChannels: { call: true, chat: false },
    })
  })

  it("normalizes the advisor name", () => {
    const advisor = createAdvisor({
      id: "1",
      name: "  Advisor   Laura  ",
      ratePerMinuteCents: 499,
      supportedChannels: { call: true, chat: false },
    })

    expect(advisor.name).toBe("Advisor Laura")
  })

  it("rejects an empty name", () => {
    expect(() =>
      createAdvisor({
        id: "1",
        name: "   ",
        ratePerMinuteCents: 499,
        supportedChannels: { call: true, chat: false },
      }),
    ).toThrow(/name/i)
  })

  it("rejects an invalid rate", () => {
    expect(() =>
      createAdvisor({
        id: "1",
        name: "Advisor Laura",
        ratePerMinuteCents: 4.99,
        supportedChannels: { call: true, chat: false },
      }),
    ).toThrow(/integer/i)
  })

  it("rejects advisors without any supported channel", () => {
    expect(() =>
      createAdvisor({
        id: "1",
        name: "Advisor Laura",
        ratePerMinuteCents: 499,
        supportedChannels: { call: false, chat: false },
      }),
    ).toThrow(/channel/i)
  })

  it("allows call-only advisors", () => {
    const advisor = createAdvisor({
      id: "1",
      name: "Advisor Laura",
      ratePerMinuteCents: 499,
      supportedChannels: { call: true, chat: false },
    })

    expect(advisor.supportedChannels).toEqual({ call: true, chat: false })
  })

  it("allows chat-only advisors", () => {
    const advisor = createAdvisor({
      id: "5",
      name: "Sophia Lang",
      ratePerMinuteCents: 550,
      supportedChannels: { call: false, chat: true },
    })

    expect(advisor.supportedChannels).toEqual({ call: false, chat: true })
  })

  it("allows both channels", () => {
    const advisor = createAdvisor({
      id: "4",
      name: "RexFrederick",
      ratePerMinuteCents: 425,
      supportedChannels: { call: true, chat: true },
    })

    expect(advisor.supportedChannels).toEqual({ call: true, chat: true })
  })

  it("does not store presence on the advisor entity", () => {
    const advisor = createAdvisor({
      id: "1",
      name: "Advisor Laura",
      ratePerMinuteCents: 499,
      supportedChannels: { call: true, chat: false },
    })

    expect(advisor).not.toHaveProperty("presence")
  })
})
