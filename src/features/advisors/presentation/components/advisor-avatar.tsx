import Image from "next/image"

import { cn } from "@/lib/utils"
import type { AdvisorAvatarView, AdvisorPresenceView } from "../types/advisor-view"

const INITIAL_TONES = [
  "bg-[#143433] text-[#5eead4]",
  "bg-[#1e293b] text-[#93c5fd]",
  "bg-[#3b1d2d] text-[#f9a8d4]",
  "bg-[#1c2e1c] text-[#86efac]",
  "bg-[#2a2140] text-[#c4b5fd]",
  "bg-[#3b2f14] text-[#fcd34d]",
  "bg-[#14303b] text-[#67e8f9]",
  "bg-[#3b1717] text-[#fda4af]",
] as const

type AdvisorAvatarProps = {
  advisorId: number
  name: string
  avatar: AdvisorAvatarView
  presence: AdvisorPresenceView
}

/**
 * Portrait or deterministic initials fallback.
 * Presence is labeled in text so it is not color-only.
 */
export function AdvisorAvatar({
  advisorId,
  name,
  avatar,
  presence,
}: AdvisorAvatarProps) {
  const tone = INITIAL_TONES[advisorId % INITIAL_TONES.length]
  const isOnline = presence === "online"

  return (
    <div className="relative">
      <span className="block size-16 overflow-hidden rounded-full ring-2 ring-hairline md:size-[76px]">
        {avatar.imageUrl ? (
          <Image
            src={avatar.imageUrl}
            alt={avatar.imageAlt}
            width={76}
            height={76}
            sizes="(min-width: 768px) 76px, 64px"
            className="size-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              "flex size-full items-center justify-center text-sm font-semibold tracking-wide md:text-base",
              tone,
            )}
          >
            {avatar.initials}
          </span>
        )}
      </span>
      {!avatar.imageUrl ? (
        <span className="sr-only">{avatar.imageAlt}</span>
      ) : null}

      <span
        className={cn(
          "absolute -right-1 -bottom-1 inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[0.625rem] font-semibold",
          "border-hairline bg-surface text-ink shadow-sm",
          isOnline ? "pr-1.5" : "pr-1.5",
        )}
      >
        <span
          className={cn(
            "relative flex size-2",
            isOnline ? "text-presence-online" : "text-presence-offline",
          )}
          aria-hidden="true"
        >
          {isOnline ? (
            <>
              <span className="live-ping absolute inline-flex size-full rounded-full bg-teal-bright" />
              <span className="relative inline-flex size-2 rounded-full bg-presence-online" />
            </>
          ) : (
            <span className="inline-flex size-2 rounded-full bg-presence-offline" />
          )}
        </span>
        <span>{isOnline ? "Online" : "Offline"}</span>
        <span className="sr-only">
          {name} is currently {isOnline ? "online" : "offline"}
        </span>
      </span>
    </div>
  )
}
