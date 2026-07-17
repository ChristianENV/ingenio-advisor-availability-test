type AdvisorListSkeletonProps = {
  rows?: number
}

export function AdvisorListSkeleton({ rows = 4 }: AdvisorListSkeletonProps) {
  return (
    <ul aria-hidden="true" className="divide-y divide-hairline">
      {Array.from({ length: rows }).map((_, index) => (
        <li key={index} className="advisor-row px-4 py-5 sm:px-5 md:px-6 md:py-6">
          <div className="advisor-row__avatar">
            <span className="skeleton-shimmer block size-16 rounded-full md:size-[76px]" />
          </div>
          <div className="advisor-row__name self-end md:self-auto">
            <span className="skeleton-shimmer block h-5 w-32 rounded-md sm:w-40" />
          </div>
          <div className="advisor-row__status flex flex-wrap gap-2 md:mt-1">
            <span className="skeleton-shimmer block h-6 w-24 rounded-full sm:w-28" />
            <span className="skeleton-shimmer block h-6 w-24 rounded-full sm:w-28" />
          </div>
          <div className="advisor-row__rate flex justify-end">
            <span className="skeleton-shimmer block h-7 w-16 rounded-md sm:w-20" />
          </div>
          <div className="advisor-row__actions grid grid-cols-2 gap-2.5 sm:gap-3 md:flex md:gap-2.5">
            <span className="skeleton-shimmer block h-12 w-full rounded-xl md:w-[7.5rem]" />
            <span className="skeleton-shimmer block h-12 w-full rounded-xl md:w-[7.5rem]" />
          </div>
        </li>
      ))}
    </ul>
  )
}
