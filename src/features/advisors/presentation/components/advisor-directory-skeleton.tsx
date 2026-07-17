import { AdvisorListSkeleton } from "./advisor-list-skeleton"

/**
 * Route-level loading skeleton that mirrors the advisor directory geometry.
 * The visual scaffolding is hidden from assistive tech; a single live status
 * message announces the loading state instead.
 */
export function AdvisorDirectorySkeleton() {
  return (
    <main
      aria-busy="true"
      className="mx-auto w-full max-w-[1160px] px-4 pt-6 pb-16 sm:pt-8 md:px-6 md:pt-10"
    >
      <p role="status" className="sr-only">
        Loading advisor availability
      </p>

      <div aria-hidden="true">
        <div className="bg-header relative isolate overflow-hidden rounded-2xl px-4 py-5 shadow-lg shadow-black/10 sm:px-6 sm:py-6 md:px-8 md:py-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1 space-y-3">
              <span className="skeleton-shimmer block h-3 w-40 rounded-full" />
              <span className="skeleton-shimmer block h-9 w-64 rounded-md md:h-11" />
              <span className="skeleton-shimmer block h-4 w-80 max-w-full rounded-md" />
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <span className="skeleton-shimmer block h-8 w-52 rounded-full" />
              <span className="skeleton-shimmer block h-4 w-32 rounded-md" />
            </div>
          </div>
        </div>

        <section className="mt-7 md:mt-8">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="skeleton-shimmer block h-6 w-40 rounded-md" />
            <span className="skeleton-shimmer block h-5 w-24 rounded-full" />
          </div>

          <div className="border-hairline bg-surface overflow-hidden rounded-2xl border shadow-sm shadow-black/[0.03] dark:shadow-black/30">
            <AdvisorListSkeleton />
          </div>
        </section>
      </div>
    </main>
  )
}
