"use client"

import { AlertTriangle, RefreshCw } from "lucide-react"

type AdvisorListErrorStateProps = {
  onRetry?: () => void
}

export function AdvisorListErrorState({ onRetry }: AdvisorListErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-canvas text-muted-ink ring-1 ring-hairline">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </span>
      <p className="text-base font-semibold text-ink">
        We couldn&apos;t load advisor availability
      </p>
      <p className="max-w-xs text-sm text-muted-ink">
        Something went wrong on our end. Please try again in a moment.
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white transition-colors duration-150 outline-none hover:bg-teal-deep focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:text-primary-foreground"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Try again
        </button>
      ) : null}
    </div>
  )
}
