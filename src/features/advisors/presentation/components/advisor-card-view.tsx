"use client"

import { cn } from "@/lib/utils"
import type { AdvisorCardViewProps } from "../types/advisor-view"
import { AdvisorActionButton } from "./advisor-action-button"
import { AdvisorAvatar } from "./advisor-avatar"
import { AdvisorChannelStatus } from "./advisor-channel-status"

export function AdvisorCardView({
  id,
  name,
  avatar,
  presence,
  rateAmountLabel,
  rateUnitLabel,
  callStatus,
  chatStatus,
  callAction,
  chatAction,
  onCall,
  onChat,
}: AdvisorCardViewProps) {
  return (
    <div className="advisor-row px-4 py-5 sm:px-5 md:px-6 md:py-6">
      <div className="advisor-row__avatar">
        <AdvisorAvatar
          advisorId={id}
          name={name}
          avatar={avatar}
          presence={presence}
        />
      </div>

      <div className="advisor-row__name min-w-0 self-end md:self-auto">
        <h3 className="truncate text-lg font-semibold tracking-tight text-ink md:text-xl">
          {name}
        </h3>
      </div>

      <div className="advisor-row__status flex flex-wrap items-center gap-2 self-start md:mt-1">
        <AdvisorChannelStatus
          channel="call"
          label={callStatus.label}
          available={callStatus.available}
        />
        <AdvisorChannelStatus
          channel="chat"
          label={chatStatus.label}
          available={chatStatus.available}
        />
      </div>

      <div className="advisor-row__rate min-w-0">
        <div className="flex items-baseline justify-end gap-1">
          <span className="text-xl font-semibold tracking-tight text-ink tabular-nums sm:text-2xl md:text-[1.75rem]">
            {rateAmountLabel}
          </span>
          <span className="text-xs font-medium text-muted-ink">
            {rateUnitLabel}
          </span>
        </div>
      </div>

      <div
        className={cn(
          "advisor-row__actions grid grid-cols-2 gap-2.5 sm:gap-3",
          "md:flex md:items-center md:gap-2.5",
        )}
      >
        <AdvisorActionButton
          channel="call"
          tone="primary"
          label={callAction.label}
          disabled={callAction.disabled}
          advisorName={name}
          onClick={() => onCall?.(id)}
        />
        <AdvisorActionButton
          channel="chat"
          tone="secondary"
          label={chatAction.label}
          disabled={chatAction.disabled}
          advisorName={name}
          onClick={() => onChat?.(id)}
        />
      </div>
    </div>
  )
}
