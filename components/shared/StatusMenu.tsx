"use client"

import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  DropdownPopover,
  Button
} from "@heroui/react"
import StatusBadge, { statusLabel } from "@/components/shared/StatusBadge"
import { Status } from "@/lib/types"

const statuses: Status[] = ["review", "planned", "in_progress", "done", "closed"]

interface StatusMenuProps {
  status: Status
  onChange: (status: Status) => void
}

export default function StatusMenu({ status, onChange }: StatusMenuProps) {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button
          isIconOnly
          variant="ghost"
        className="h-6 min-w-6 border-none rounded-full bg-transparent p-0 text-primaryText hover:bg-transparent focus-visible:ring-2 focus-visible:ring-accentBlue"
        >
          <StatusBadge status={status} />
        </Button>
      </DropdownTrigger>
      <DropdownPopover placement="bottom start">
        <DropdownMenu
          aria-label="Status options"
          className="min-w-40 bg-panel border-border"
          onAction={(key) => onChange(key as Status)}
        >
          <DropdownItem id="review" textValue="In Review" className="text-primaryText rounded-lg px-2 py-2 data-[hover=true]:bg-hover data-[focus-visible=true]:bg-hover">
            <div className="flex items-center gap-3">
              <StatusBadge status="review" />
              <span className="text-sm text-primaryText">In Review</span>
            </div>
          </DropdownItem>
          <DropdownItem id="planned" textValue="Planned" className="text-primaryText rounded-lg px-2 py-2 data-[hover=true]:bg-hover data-[focus-visible=true]:bg-hover">
            <div className="flex items-center gap-3">
              <StatusBadge status="planned" />
              <span className="text-sm text-primaryText">Planned</span>
            </div>
          </DropdownItem>
          <DropdownItem id="in_progress" textValue="In Progress" className="text-primaryText rounded-lg px-2 py-2 data-[hover=true]:bg-hover data-[focus-visible=true]:bg-hover">
            <div className="flex items-center gap-3">
              <StatusBadge status="in_progress" />
              <span className="text-sm text-primaryText">In Progress</span>
            </div>
          </DropdownItem>
          <DropdownItem id="done" textValue="Done" className="text-primaryText rounded-lg px-2 py-2 data-[hover=true]:bg-hover data-[focus-visible=true]:bg-hover">
            <div className="flex items-center gap-3">
              <StatusBadge status="done" />
              <span className="text-sm text-primaryText">Done</span>
            </div>
          </DropdownItem>
          <DropdownItem id="closed" textValue="Closed" className="text-primaryText rounded-lg px-2 py-2 data-[hover=true]:bg-hover data-[focus-visible=true]:bg-hover">
            <div className="flex items-center gap-3">
              <StatusBadge status="closed" />
              <span className="text-sm text-primaryText">Closed</span>
            </div>
          </DropdownItem>
        </DropdownMenu>
      </DropdownPopover>
    </Dropdown>
  )
}
