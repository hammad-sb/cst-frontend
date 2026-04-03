"use client"

import { Button } from "@heroui/react"
import { ChevronDown, Search } from "@/components/shared/Icons"
import { Conversation } from "@/lib/types"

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

interface ConversationListProps {
  conversations: Conversation[]
  selectedId: number
  onSelect: (id: number) => void
  mode?: "inbox" | "case"
  tab?: "inbox" | "mentions"
  onTabChange?: (tab: "inbox" | "mentions") => void
}

export default function ConversationList({
  conversations,
  selectedId,
  onSelect,
  mode = "inbox",
  tab = "inbox",
  onTabChange
}: ConversationListProps) {
  return (
    <aside className="flex h-full w-full shrink-0 flex-col border-r border-border bg-panel lg:w-conversation">
      <div className="border-b border-border px-4 py-3">
        {mode === "inbox" ? (
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onTabChange?.("inbox")}
                className={`focus-ring text-sm transition-colors duration-150 ${
                  tab === "inbox" ? "text-primaryText" : "text-mutedText hover:text-primaryText"
                }`}
              >
                Inbox
              </button>
              <button
                type="button"
                onClick={() => onTabChange?.("mentions")}
                className={`focus-ring text-sm transition-colors duration-150 ${
                  tab === "mentions" ? "text-primaryText" : "text-mutedText hover:text-primaryText"
                }`}
              >
                Mentions
              </button>
            </div>
            <div className="flex items-center gap-1">
              <Button isIconOnly variant="ghost" className="border-none h-8 min-w-8 text-mutedText hover:bg-transparent hover:text-primaryText">
                <Search className="h-4 w-4" />
              </Button>
              <Button isIconOnly variant="ghost" className="border-none h-8 min-w-8 text-mutedText hover:bg-transparent hover:text-primaryText">
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <h1 className="text-base font-medium text-primaryText">Case</h1>
            <Button isIconOnly variant="ghost" className="border-none h-8 min-w-8 text-mutedText hover:bg-transparent hover:text-primaryText">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto px-1.5 py-2">
        {conversations.map((conversation) => {
          const active = conversation.id === selectedId
          return (
            <button
              key={conversation.id}
              type="button"
              onClick={() => onSelect(conversation.id)}
              className={`focus-ring flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 ${
                active ? "bg-active" : "hover:bg-hover"
              }`}
            >
              <div className="mt-0.5 flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${conversation.unread ? "bg-accentBlue" : "bg-transparent"}`} />
                <div
                  className="h-8 w-8 shrink-0 rounded-full"
                  style={{ background: gradients[conversation.name] }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate text-sm font-medium text-primaryText">{conversation.name}</p>
                  <span className="text-xs text-mutedText">{conversation.time}</span>
                </div>
                <p className="truncate text-xs leading-5 text-mutedText">{conversation.subject}</p>
              </div>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
