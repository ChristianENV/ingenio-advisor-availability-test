"use client"

import { useCallback, useState } from "react"

import { createAdvisorConnectionPreview } from "../mappers/create-advisor-connection-preview"
import type { AdvisorCardViewProps } from "../types/advisor-view"
import type { AdvisorConnectionPreview } from "../mappers/create-advisor-connection-preview"

/**
 * Local UI state for the Call/Chat demo dialog.
 * Snapshot is frozen at open time so roster polling cannot dismiss or mutate it.
 */
export function useAdvisorConnectionPreview(advisors: readonly AdvisorCardViewProps[]) {
  const [connectionPreview, setConnectionPreview] = useState<AdvisorConnectionPreview | null>(null)

  const openCallPreview = useCallback(
    (advisorId: string) => {
      const card = advisors.find((advisor) => advisor.id === advisorId)

      if (!card || card.callAction.disabled) {
        return
      }

      setConnectionPreview(createAdvisorConnectionPreview(card, "call"))
    },
    [advisors],
  )

  const openChatPreview = useCallback(
    (advisorId: string) => {
      const card = advisors.find((advisor) => advisor.id === advisorId)

      if (!card || card.chatAction.disabled) {
        return
      }

      setConnectionPreview(createAdvisorConnectionPreview(card, "chat"))
    },
    [advisors],
  )

  const closeConnectionPreview = useCallback(() => {
    setConnectionPreview(null)
  }, [])

  return {
    connectionPreview,
    isConnectionPreviewOpen: connectionPreview !== null,
    openCallPreview,
    openChatPreview,
    closeConnectionPreview,
  }
}
