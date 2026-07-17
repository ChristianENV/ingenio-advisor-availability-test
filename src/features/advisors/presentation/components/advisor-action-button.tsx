"use client"

import { MessageSquare, Phone } from "lucide-react"

import { cn } from "@/lib/utils"

type AdvisorActionButtonProps = {
  channel: "call" | "chat"
  label: string
  disabled: boolean
  /** Visual weight: call is primary, chat is secondary. */
  tone: "primary" | "secondary"
  advisorName: string
  onClick?: () => void
}

export function AdvisorActionButton({
  channel,
  label,
  disabled,
  tone,
  advisorName,
  onClick,
}: AdvisorActionButtonProps) {
  const Icon = channel === "call" ? Phone : MessageSquare
  const verb = channel === "call" ? "Call" : "Chat with"
  const accessibleLabel = disabled
    ? `${verb} ${advisorName} — currently unavailable`
    : `${verb} ${advisorName} now`

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={accessibleLabel}
      className={cn(
        "inline-flex h-12 min-w-0 items-center justify-center gap-2 rounded-xl px-3 text-[0.75rem] font-semibold tracking-wide uppercase sm:min-w-[7.5rem] sm:px-4 sm:text-[0.8125rem]",
        "transition-[background-color,color,box-shadow,transform] duration-150 outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        disabled &&
          "cursor-not-allowed bg-disabled-surface text-disabled-ink shadow-none",
        !disabled &&
          tone === "primary" &&
          "bg-teal text-white shadow-sm shadow-teal/25 hover:bg-teal-deep active:translate-y-px dark:text-primary-foreground",
        !disabled &&
          tone === "secondary" &&
          "border border-teal/35 bg-teal-soft text-teal-deep hover:border-teal/60 hover:bg-teal/12 active:translate-y-px",
      )}
    >
      <Icon className="size-[1.15rem] shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </button>
  )
}
