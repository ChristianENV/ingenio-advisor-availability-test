import type { AdvisorCardViewProps } from "../types/advisor-view"

function offlineAdvisor(
  partial: Pick<
    AdvisorCardViewProps,
    "id" | "name" | "avatar" | "rateAmountLabel"
  >,
): AdvisorCardViewProps {
  return {
    ...partial,
    rateUnitLabel: "/ min",
    presence: "offline",
    callStatus: { label: "Call unavailable", available: false },
    chatStatus: { label: "Chat unavailable", available: false },
    callAction: { label: "CALL LATER", disabled: true },
    chatAction: { label: "CHAT LATER", disabled: true },
  }
}

/**
 * Preview-only, display-ready advisor data.
 *
 * Reusable presentation components must NOT import this file. It exists so the
 * preview route can render a realistic populated directory.
 */
export const previewAdvisors: AdvisorCardViewProps[] = [
  {
    id: 1,
    name: "Advisor Laura",
    avatar: {
      imageUrl: "/advisors/laura.png",
      imageAlt: "Portrait of Advisor Laura",
      initials: "AL",
    },
    rateAmountLabel: "$4.99",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat unavailable", available: false },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT LATER", disabled: true },
  },
  {
    id: 2,
    name: "Miss Elisabeth",
    avatar: {
      imageUrl: "/advisors/elisabeth.png",
      imageAlt: "Portrait of Miss Elisabeth",
      initials: "ME",
    },
    rateAmountLabel: "$7.99",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat unavailable", available: false },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT LATER", disabled: true },
  },
  {
    id: 3,
    name: "Advisor Jada",
    avatar: {
      imageUrl: "/advisors/jada.png",
      imageAlt: "Portrait of Advisor Jada",
      initials: "AJ",
    },
    rateAmountLabel: "$2.49",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat unavailable", available: false },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT LATER", disabled: true },
  },
  {
    id: 4,
    name: "RexFrederick",
    avatar: {
      imageUrl: "/advisors/rex.png",
      imageAlt: "Portrait of RexFrederick",
      initials: "RF",
    },
    rateAmountLabel: "$4.25",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat available", available: true },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT NOW", disabled: false },
  },
  {
    id: 5,
    name: "Sophia Lang",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Sophia Lang",
      initials: "SL",
    },
    rateAmountLabel: "$5.50",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call unavailable", available: false },
    chatStatus: { label: "Chat available", available: true },
    callAction: { label: "CALL LATER", disabled: true },
    chatAction: { label: "CHAT NOW", disabled: false },
  },
  {
    id: 6,
    name: "Marcus Hale",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Marcus Hale",
      initials: "MH",
    },
    rateAmountLabel: "$3.75",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat available", available: true },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT NOW", disabled: false },
  },
  {
    id: 7,
    name: "Priya Nair",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Priya Nair",
      initials: "PN",
    },
    rateAmountLabel: "$6.25",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat unavailable", available: false },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT LATER", disabled: true },
  },
  {
    id: 8,
    name: "Noah Bennett",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Noah Bennett",
      initials: "NB",
    },
    rateAmountLabel: "$3.99",
    rateUnitLabel: "/ min",
    presence: "online",
    callStatus: { label: "Call unavailable", available: false },
    chatStatus: { label: "Chat available", available: true },
    callAction: { label: "CALL LATER", disabled: true },
    chatAction: { label: "CHAT NOW", disabled: false },
  },
  offlineAdvisor({
    id: 9,
    name: "Clara Winslow",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Clara Winslow",
      initials: "CW",
    },
    rateAmountLabel: "$4.50",
  }),
  offlineAdvisor({
    id: 10,
    name: "Diego Morales",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Diego Morales",
      initials: "DM",
    },
    rateAmountLabel: "$5.99",
  }),
  offlineAdvisor({
    id: 11,
    name: "Amelia Croft",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Amelia Croft",
      initials: "AC",
    },
    rateAmountLabel: "$2.99",
  }),
  offlineAdvisor({
    id: 12,
    name: "Jonah Pierce",
    avatar: {
      imageUrl: null,
      imageAlt: "Initials avatar for Jonah Pierce",
      initials: "JP",
    },
    rateAmountLabel: "$8.50",
  }),
]
