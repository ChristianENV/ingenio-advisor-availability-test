import { describe, expect, it } from "vitest"

import type { AdvisorCardViewProps } from "../types/advisor-view"
import { filterAdvisorDirectory } from "./filter-advisor-directory"

function createCard(
  overrides: Pick<AdvisorCardViewProps, "id" | "name" | "presence"> & Partial<AdvisorCardViewProps>,
): AdvisorCardViewProps {
  return {
    avatar: {
      imageUrl: null,
      imageAlt: `Portrait of ${overrides.name}`,
      initials: "AA",
    },
    rateAmountLabel: "$1.00",
    rateUnitLabel: "/ min",
    callStatus: { label: "Call available", available: true },
    chatStatus: { label: "Chat available", available: true },
    callAction: { label: "CALL NOW", disabled: false },
    chatAction: { label: "CHAT NOW", disabled: false },
    ...overrides,
  }
}

const roster: AdvisorCardViewProps[] = [
  createCard({ id: "1", name: "Advisor Laura", presence: "online" }),
  createCard({ id: "2", name: "Miss Elisabeth", presence: "offline" }),
  createCard({ id: "3", name: "Advisor Jada", presence: "online" }),
  createCard({ id: "4", name: "RexFrederick", presence: "offline" }),
]

describe("filterAdvisorDirectory", () => {
  it("returns the full roster for the All presence filter", () => {
    const result = filterAdvisorDirectory({
      advisors: roster,
      searchQuery: "",
      presenceFilter: "all",
    })

    expect(result.filteredAdvisors).toHaveLength(4)
    expect(result.counts).toEqual({ all: 4, online: 2, offline: 2 })
    expect(result.hasActiveFilters).toBe(false)
    expect(result.isNoResults).toBe(false)
  })

  it("filters to online advisors", () => {
    const result = filterAdvisorDirectory({
      advisors: roster,
      searchQuery: "",
      presenceFilter: "online",
    })

    expect(result.filteredAdvisors.map((advisor) => advisor.id)).toEqual(["1", "3"])
    expect(result.hasActiveFilters).toBe(true)
  })

  it("filters to offline advisors", () => {
    const result = filterAdvisorDirectory({
      advisors: roster,
      searchQuery: "",
      presenceFilter: "offline",
    })

    expect(result.filteredAdvisors.map((advisor) => advisor.id)).toEqual(["2", "4"])
  })

  it("matches search case-insensitively and trims whitespace", () => {
    const result = filterAdvisorDirectory({
      advisors: roster,
      searchQuery: "  LaUrA  ",
      presenceFilter: "all",
    })

    expect(result.filteredAdvisors).toHaveLength(1)
    expect(result.filteredAdvisors[0]?.name).toBe("Advisor Laura")
    expect(result.hasActiveFilters).toBe(true)
  })

  it("combines search and presence filters", () => {
    const result = filterAdvisorDirectory({
      advisors: roster,
      searchQuery: "advisor",
      presenceFilter: "online",
    })

    expect(result.filteredAdvisors.map((advisor) => advisor.id)).toEqual(["1", "3"])
  })

  it("reports no-results when filters match nothing", () => {
    const result = filterAdvisorDirectory({
      advisors: roster,
      searchQuery: "nobody",
      presenceFilter: "offline",
    })

    expect(result.filteredAdvisors).toHaveLength(0)
    expect(result.isNoResults).toBe(true)
    expect(result.hasActiveFilters).toBe(true)
  })

  it("does not mutate the original advisors array", () => {
    const original = [...roster]

    filterAdvisorDirectory({
      advisors: roster,
      searchQuery: "laura",
      presenceFilter: "online",
    })

    expect(roster).toEqual(original)
    expect(roster).toHaveLength(4)
  })
})
