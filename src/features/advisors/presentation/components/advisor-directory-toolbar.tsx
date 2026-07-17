"use client"

import { useId, type KeyboardEvent } from "react"
import { Search, X } from "lucide-react"

import { Input } from "@/components/ui/input"
import type { AdvisorPresenceFilter } from "../types/advisor-view"
import { AdvisorPresenceFilterControl } from "./advisor-presence-filter"

type AdvisorDirectoryToolbarProps = {
  searchQuery: string
  onSearchQueryChange: (query: string) => void
  onClearSearch: () => void
  presenceFilter: AdvisorPresenceFilter
  onPresenceFilterChange: (filter: AdvisorPresenceFilter) => void
  filterCounts: {
    all: number
    online: number
    offline: number
  }
}

export function AdvisorDirectoryToolbar({
  searchQuery,
  onSearchQueryChange,
  onClearSearch,
  presenceFilter,
  onPresenceFilterChange,
  filterCounts,
}: AdvisorDirectoryToolbarProps) {
  const searchId = useId()

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape" && searchQuery.length > 0) {
      event.preventDefault()
      onClearSearch()
    }
  }

  return (
    <div className="mb-4 flex w-full min-w-0 flex-col gap-3">
      <div className="relative min-w-0">
        <label htmlFor={searchId} className="sr-only">
          Search advisors by name
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-ink"
          aria-hidden="true"
        />
        <Input
          id={searchId}
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          onKeyDown={handleSearchKeyDown}
          placeholder="Search advisors"
          autoComplete="off"
          className="h-11 w-full border-hairline bg-surface pr-10 pl-10 text-ink placeholder:text-muted-ink focus-visible:ring-teal/40"
        />
        {searchQuery.length > 0 ? (
          <button
            type="button"
            onClick={onClearSearch}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-ink outline-none hover:bg-canvas hover:text-ink focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <AdvisorPresenceFilterControl
        value={presenceFilter}
        onChange={onPresenceFilterChange}
        counts={filterCounts}
      />
    </div>
  )
}
