import { Users } from "lucide-react"

export function AdvisorListEmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-teal-soft text-teal-deep">
        <Users className="size-5" aria-hidden="true" />
      </span>
      <p className="text-base font-semibold text-ink">No advisors available</p>
      <p className="max-w-xs text-sm text-muted-ink">
        Everyone is offline right now. Check back shortly — availability updates
        automatically.
      </p>
    </div>
  )
}
