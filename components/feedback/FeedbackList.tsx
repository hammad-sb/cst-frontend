"use client"

import { Button } from "@heroui/react"
import { useState } from "react"
import FeedbackRow from "@/components/feedback/FeedbackRow"
import { ChevronsUpDown, Search } from "@/components/shared/Icons"
import { FeedbackItem, Status } from "@/lib/types"

interface FeedbackListProps {
  items: FeedbackItem[]
  title?: string
  childHref?: string
}

export default function FeedbackList({ items, title = "Feedback", childHref }: FeedbackListProps) {
  const [rows, setRows] = useState(items)

  const toggleRow = (id: number) => {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, expanded: !row.expanded } : row))
    )
  }

  const updateStatus = (id: number, status: Status) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, status } : row)))
  }

  return (
    <section className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-base font-medium text-primaryText">{title}</h1>
          <div className="flex items-center gap-2">
            <Button isIconOnly variant="ghost" className="border-none h-8 min-w-8 text-mutedText hover:bg-transparent hover:text-primaryText">
              <Search className="h-4 w-4" />
            </Button>
            <Button isIconOnly variant="ghost" className="border-none h-8 min-w-8 text-mutedText hover:bg-transparent hover:text-primaryText">
              <ChevronsUpDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {rows.map((item) => (
          <FeedbackRow key={item.id} item={item} onToggle={toggleRow} onStatusChange={updateStatus} childHref={childHref} />
        ))}
      </div>
    </section>
  )
}
