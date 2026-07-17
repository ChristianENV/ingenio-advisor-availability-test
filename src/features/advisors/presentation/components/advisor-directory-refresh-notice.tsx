"use client"

import { RefreshCw } from "lucide-react"

type AdvisorDirectoryRefreshNoticeProps = {
  onRetry?: () => void
}

export function AdvisorDirectoryRefreshNotice({ onRetry }: AdvisorDirectoryRefreshNoticeProps) {
  return (
    <div
      role="status"
      className="border-hairline bg-canvas text-muted-ink mb-4 flex flex-col gap-3 rounded-xl border px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-ink text-left">
        We couldn&apos;t refresh availability. Showing the latest available update.
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="text-teal-deep hover:text-teal focus-visible:ring-ring inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold outline-none focus-visible:ring-2"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Retry
        </button>
      ) : null}
    </div>
  )
}
