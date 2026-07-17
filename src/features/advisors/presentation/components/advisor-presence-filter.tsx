"use client"

import { cn } from "@/lib/utils"
import type { AdvisorPresenceFilter } from "../types/advisor-view"

type AdvisorPresenceFilterProps = {
  value: AdvisorPresenceFilter
  onChange: (value: AdvisorPresenceFilter) => void
  counts: {
    all: number
    online: number
    offline: number
  }
}

const OPTIONS: {
  value: AdvisorPresenceFilter
  label: string
  countKey: keyof AdvisorPresenceFilterProps["counts"]
}[] = [
  { value: "all", label: "All", countKey: "all" },
  { value: "online", label: "Online", countKey: "online" },
  { value: "offline", label: "Offline", countKey: "offline" },
]

/**
 * Segmented presence filter with counts.
 * Uses native buttons + aria-pressed for accessible single selection.
 */
export function AdvisorPresenceFilterControl({
  value,
  onChange,
  counts,
}: AdvisorPresenceFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter advisors by presence"
      className="grid w-full grid-cols-3 gap-1 rounded-xl border border-hairline bg-canvas p-1 sm:inline-grid sm:w-auto"
    >
      {OPTIONS.map((option) => {
        const selected = value === option.value
        const count = counts[option.countKey]
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex min-w-0 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors outline-none sm:px-3 sm:text-sm",
              "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
              selected
                ? "bg-surface text-ink shadow-sm ring-1 ring-hairline"
                : "text-muted-ink hover:bg-surface/70 hover:text-ink",
            )}
          >
            <span className="truncate">{option.label}</span>
            <span
              className={cn(
                "tabular-nums rounded-full px-1.5 py-0.5 text-[0.6875rem]",
                selected
                  ? "bg-teal-soft text-teal-deep"
                  : "bg-disabled-surface text-disabled-ink",
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
