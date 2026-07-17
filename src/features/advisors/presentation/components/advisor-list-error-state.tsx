"use client"

import { AlertTriangle, RefreshCw } from "lucide-react"

type AdvisorListErrorStateProps = {
  onRetry?: () => void
}

export function AdvisorListErrorState({ onRetry }: AdvisorListErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="bg-canvas text-muted-ink ring-hairline flex size-12 items-center justify-center rounded-full ring-1">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </span>
      <p role="alert" className="text-ink text-base font-semibold">
        Advisor availability is temporarily unavailable
      </p>
      <p className="text-muted-ink max-w-xs text-sm">
        Please try again in a moment. Your connection and filters are unchanged.
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="bg-teal hover:bg-teal-deep focus-visible:ring-ring focus-visible:ring-offset-surface dark:text-primary-foreground mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Try again
        </button>
      ) : null}
    </div>
  )
}
