import { Check, MessageSquare, Phone, X } from "lucide-react"

import { cn } from "@/lib/utils"

type AdvisorChannelStatusProps = {
  channel: "call" | "chat"
  label: string
  available: boolean
}

export function AdvisorChannelStatus({
  channel,
  label,
  available,
}: AdvisorChannelStatusProps) {
  const ChannelIcon = channel === "call" ? Phone : MessageSquare
  const StateIcon = available ? Check : X

  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        available
          ? "border-teal/20 bg-teal-soft text-teal-deep"
          : "border-hairline bg-canvas text-muted-ink",
      )}
    >
      <ChannelIcon className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
      <StateIcon
        className={cn(
          "size-3 shrink-0",
          available ? "text-teal" : "text-disabled-ink",
        )}
        aria-hidden="true"
      />
    </span>
  )
}
