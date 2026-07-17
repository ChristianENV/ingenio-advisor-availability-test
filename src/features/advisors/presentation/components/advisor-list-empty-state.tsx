import { Users } from "lucide-react"

export function AdvisorListEmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="bg-teal-soft text-teal-deep flex size-12 items-center justify-center rounded-full">
        <Users className="size-5" aria-hidden="true" />
      </span>
      <p className="text-ink text-base font-semibold">No advisors available</p>
      <p className="text-muted-ink max-w-xs text-sm">
        Everyone is offline right now. Check back shortly — availability updates automatically.
      </p>
    </div>
  )
}
