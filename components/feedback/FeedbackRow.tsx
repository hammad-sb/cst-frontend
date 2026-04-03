"use client"

import { useRouter } from "next/navigation"
import { ChevronDown, ChevronRight, ArrowUpRight } from "@/components/shared/Icons"
import StatusMenu from "@/components/shared/StatusMenu"
import { FeedbackItem, Status } from "@/lib/types"

interface FeedbackRowProps {
  item: FeedbackItem
  onToggle: (id: number) => void
  onStatusChange: (id: number, status: Status) => void
  childHref?: string
}

export default function FeedbackRow({ item, onToggle, onStatusChange, childHref = "/feedback/email?compact=1" }: FeedbackRowProps) {
  const router = useRouter()

  return (
    <div className="border-b border-border">
      <div className="flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-hover">
        <span className="w-8 text-xs text-mutedText">{item.count}</span>
        <StatusMenu status={item.status} onChange={(status) => onStatusChange(item.id, status)} />
        <div className="flex-1">
          <span className="text-sm text-primaryText">{item.title}</span>
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            if (item.subItems?.length) onToggle(item.id)
          }}
          className="focus-ring rounded-lg p-1 text-mutedText transition-colors duration-150 hover:bg-card hover:text-primaryText"
          aria-label={item.expanded ? "Collapse row" : "Expand row"}
        >
          {item.subItems?.length ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
      </div>
      {item.expanded && item.subItems?.length ? (
        <div className="space-y-2 px-4 pb-4 pl-16">
          {item.subItems.map((subItem) => (
            <button
              key={subItem}
              type="button"
              onClick={() => router.push(childHref)}
              className="focus-ring flex items-center gap-2 text-sm text-primaryText"
            >
              <ArrowUpRight className="h-4 w-4" />
              <span>{subItem}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
