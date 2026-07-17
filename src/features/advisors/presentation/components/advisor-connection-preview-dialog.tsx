"use client"

import Image from "next/image"
import { useEffect, useId, useState, type FormEvent } from "react"
import { MessageSquare, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

import type { AdvisorConnectionPreview } from "../mappers/create-advisor-connection-preview"

const CALL_CONNECT_DELAY_MS = 900

type ChatMessage = {
  id: string
  author: "advisor" | "you"
  text: string
}

type AdvisorConnectionPreviewDialogProps = {
  preview: AdvisorConnectionPreview | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function PreviewAvatar({ preview }: { preview: AdvisorConnectionPreview }) {
  return (
    <span className="ring-hairline relative block size-12 shrink-0 overflow-hidden rounded-full ring-2">
      {preview.avatarUrl ? (
        <Image
          src={preview.avatarUrl}
          alt={`Portrait of ${preview.advisorName}`}
          width={48}
          height={48}
          sizes="48px"
          className="size-full object-cover"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="bg-teal-soft text-teal-deep flex size-full items-center justify-center text-sm font-semibold"
          >
            {preview.initials}
          </span>
          <span className="sr-only">Portrait of {preview.advisorName}</span>
        </>
      )}
    </span>
  )
}

function CallDemoPanel({ advisorName }: { advisorName: string }) {
  const [callPhase, setCallPhase] = useState<"connecting" | "connected">("connecting")

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCallPhase("connected")
    }, CALL_CONNECT_DELAY_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-hairline bg-surface flex flex-col items-center gap-2 rounded-xl border px-4 py-6 text-center"
    >
      <span className="relative flex size-3" aria-hidden="true">
        {callPhase === "connecting" ? (
          <>
            <span className="live-ping bg-teal absolute inline-flex size-full rounded-full" />
            <span className="bg-teal relative inline-flex size-3 rounded-full" />
          </>
        ) : (
          <span className="bg-presence-online inline-flex size-3 rounded-full" />
        )}
      </span>
      <p className="text-ink text-sm font-medium">
        {callPhase === "connecting"
          ? `Connecting to ${advisorName}…`
          : `Connected to ${advisorName}`}
      </p>
    </div>
  )
}

function ChatDemoPanel({ advisorName }: { advisorName: string }) {
  const chatInputId = useId()
  const [draft, setDraft] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "greeting",
      author: "advisor",
      text: `Hi, I'm ${advisorName}. How can I help you today?`,
    },
  ])

  function sendMessage() {
    const text = draft.trim()

    if (!text) {
      return
    }

    setMessages((current) => [
      ...current,
      {
        id: `you-${current.length + 1}`,
        author: "you",
        text,
      },
    ])
    setDraft("")
  }

  function handleChatSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    sendMessage()
  }

  return (
    <div className="flex min-h-0 flex-col gap-3">
      <ul
        aria-label="Demo chat messages"
        className="border-hairline bg-canvas max-h-52 space-y-2 overflow-y-auto rounded-xl border p-3"
      >
        {messages.map((message) => (
          <li
            key={message.id}
            className={cn(
              "flex flex-col gap-0.5",
              message.author === "you" ? "items-end" : "items-start",
            )}
          >
            <span className="text-muted-ink text-[0.6875rem] font-semibold tracking-wide uppercase">
              {message.author === "you" ? "You" : advisorName}
            </span>
            <span
              className={cn(
                "max-w-[90%] rounded-2xl px-3 py-2 text-sm",
                message.author === "you"
                  ? "bg-teal text-white"
                  : "bg-surface text-ink border-hairline border",
              )}
            >
              {message.text}
            </span>
          </li>
        ))}
      </ul>

      <form onSubmit={handleChatSubmit} className="flex flex-col gap-2 sm:flex-row">
        <div className="min-w-0 flex-1">
          <label htmlFor={chatInputId} className="sr-only">
            Message to {advisorName}
          </label>
          <Input
            id={chatInputId}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a message"
            autoComplete="off"
            className="border-hairline bg-surface text-ink h-11"
          />
        </div>
        <Button type="submit" className="bg-teal hover:bg-teal-deep h-11 shrink-0 text-white">
          Send
        </Button>
      </form>
    </div>
  )
}

export function AdvisorConnectionPreviewDialog({
  preview,
  open,
  onOpenChange,
}: AdvisorConnectionPreviewDialogProps) {
  const isCall = preview?.channel === "call"
  const title = isCall ? "Demo call" : "Demo chat"
  const description = isCall
    ? "This is a simulated call. No real call or charge will be made."
    : "Demo only. Messages are not sent to a real advisor."
  const sessionKey = preview ? `${preview.advisorId}-${preview.channel}` : "closed"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-4 sm:max-w-md">
        {preview ? (
          <>
            <DialogHeader>
              <p className="text-teal-deep bg-teal-soft mb-1 inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide uppercase">
                Simulated experience
              </p>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </DialogHeader>

            <div className="border-hairline bg-canvas flex items-center gap-3 rounded-xl border px-3 py-3">
              <PreviewAvatar preview={preview} />
              <div className="min-w-0 flex-1">
                <p className="text-ink truncate font-semibold">{preview.advisorName}</p>
                {isCall ? (
                  <p className="text-muted-ink text-sm tabular-nums">{preview.formattedRate}</p>
                ) : (
                  <p className="text-muted-ink text-sm">Local chat preview</p>
                )}
              </div>
              <span
                className={cn(
                  "inline-flex size-9 shrink-0 items-center justify-center rounded-full",
                  isCall ? "bg-teal text-white" : "bg-teal-soft text-teal-deep",
                )}
                aria-hidden="true"
              >
                {isCall ? <Phone className="size-4" /> : <MessageSquare className="size-4" />}
              </span>
            </div>

            {isCall ? (
              <CallDemoPanel key={sessionKey} advisorName={preview.advisorName} />
            ) : (
              <ChatDemoPanel key={sessionKey} advisorName={preview.advisorName} />
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="border-hairline h-11"
                onClick={() => onOpenChange(false)}
              >
                {isCall ? "End demo call" : "Close demo chat"}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
