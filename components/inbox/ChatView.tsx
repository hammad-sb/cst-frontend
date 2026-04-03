"use client"

import { Avatar, Button, Tooltip } from "@heroui/react"
import { useState } from "react"
import { Bell, Link2, MoreVertical, Paperclip, Smile, Sparkles, Umbrella } from "@/components/shared/Icons"
import { Conversation, Message } from "@/lib/types"

const gradients: Record<string, string> = {
  "Michael Curry": "linear-gradient(135deg, #a855f7, #ec4899)",
  "Sarah Johnson": "linear-gradient(135deg, #3b82f6, #06b6d4)",
  "David Lee": "linear-gradient(135deg, #ec4899, #a855f7)",
  "Emma Stone": "linear-gradient(135deg, #22c55e, #14b8a6)",
  "Liam Brown": "linear-gradient(135deg, #f97316, #eab308)",
  "Olivia Wang": "linear-gradient(135deg, #14b8a6, #3b82f6)",
  "James Smith": "linear-gradient(135deg, #ef4444, #f97316)",
  "Sophia Martinez": "linear-gradient(135deg, #8b5cf6, #3b82f6)",
  "William Johnson": "linear-gradient(135deg, #f59e0b, #ef4444)"
}

interface ChatViewProps {
  conversation: Conversation
  messages: Message[]
  onClose?: () => void
  onShowDetails?: () => void
  showCloseButton?: boolean
  primaryActionIcon?: "bell" | "umbrella"
}

export default function ChatView({
  conversation,
  messages,
  onClose,
  onShowDetails,
  showCloseButton = false,
  primaryActionIcon = "bell"
}: ChatViewProps) {
  const [reply, setReply] = useState("")

  return (
    <section className="flex h-full flex-1 flex-col bg-base">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full" style={{ background: gradients[conversation.name] }} />
          <div>
            <p className="text-sm font-medium text-primaryText">{conversation.name}</p>
            <p className="text-xs text-mutedText">{conversation.subject}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {[(primaryActionIcon === "umbrella" ? Umbrella : Bell), MoreVertical].map((Icon, index) => (
            <Button key={index} isIconOnly variant="ghost" className="border-none h-9 min-w-9 text-mutedText hover:bg-transparent hover:text-primaryText">
              <Icon className="h-4 w-4" />
            </Button>
          ))}
          {onShowDetails ? (
            <Button
              variant="outline"
              size="sm"
              className="border-border bg-card text-primaryText hover:bg-hover lg:hidden"
              onPress={onShowDetails}
            >
              Details
            </Button>
          ) : null}
          {onClose || showCloseButton ? (
            <Button variant="outline" size="sm" className="border-border bg-card text-primaryText hover:bg-card" onPress={onClose}>
              Close
            </Button>
          ) : null}
        </div>
      </header>
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((message) => {
          const self = message.sender === "self"
          return (
            <div key={message.id} className={`flex ${self ? "justify-end" : "justify-start"}`}>
              <div className={`flex items-end gap-2 ${self ? "max-w-[58%] flex-row-reverse" : "max-w-[46%]"}`}>
                <div
                  className="h-7 w-7 shrink-0 rounded-full"
                  style={{
                    background: gradients[conversation.name]
                  }}
                />
                <div>
                  <div
                    className={`rounded-lg px-5 py-4 text-[13px] leading-8 ${
                      self ? "bg-accentBlue text-white" : "bg-card text-primaryText"
                    }`}
                  >
                    {message.type === "image" ? (
                      <div className="h-32 w-48 rounded-lg bg-linear-to-br from-slate-700 via-slate-600 to-slate-800" />
                    ) : (
                      message.text
                    )}
                  </div>
                  <p className={`mt-2 text-xs text-mutedText ${self ? "text-right" : ""}`}>{message.time}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <footer className="mt-auto px-4 py-4">
        <div className="rounded-lg border border-border bg-card">
          <textarea
            aria-label="Reply"
            value={reply}
            onChange={(event) => setReply(event.target.value)}
            placeholder="How can we help this customer?"
            rows={3}
            className="min-h-[74px] w-full resize-none rounded-t-lg bg-transparent px-4 py-3 text-sm text-primaryText outline-hidden placeholder:text-mutedText"
          />
          <div className="flex items-center justify-between gap-4 px-2 pb-2">
            <div className="flex items-center gap-1">
              {[{ icon: Smile, label: "Emoji" }, { icon: Paperclip, label: "Attach" }, { icon: Link2, label: "Link" }].map(
                ({ icon: Icon, label }) => (
                  <Tooltip key={label}>
                    <Tooltip.Trigger>
                      <Button isIconOnly variant="ghost" className="border-none h-8 min-w-8 text-mutedText hover:bg-hover hover:text-primaryText">
                        <Icon className="h-4 w-4" />
                      </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content>
                      {label}
                    </Tooltip.Content>
                  </Tooltip>
                )
              )}
            </div>
            <Button variant="ghost" className="border-none h-8 min-w-0 px-3 text-sm text-primaryText hover:bg-transparent" onPress={() => setReply("")}>
              Send
            </Button>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-mutedText">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Generate a smart reply in seconds</span>
        </div>
      </footer>
    </section>
  )
}
