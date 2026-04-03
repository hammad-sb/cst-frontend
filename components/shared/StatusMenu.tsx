"use client"

import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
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
    <Dropdown placement="bottom-start">
      <DropdownTrigger>
        <Button
          isIconOnly
          variant="light"
          radius="full"
          className="h-6 min-w-6 rounded-full bg-transparent p-0 text-primaryText hover:bg-transparent focus-visible:ring-2 focus-visible:ring-accentBlue"
        >
          <StatusBadge status={status} />
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        aria-label="Status options"
        className="min-w-40 rounded-lg border border-border bg-panel p-2"
        itemClasses={{
          base: "rounded-lg px-2 py-2 data-[hover=true]:bg-hover data-[focus-visible=true]:bg-hover"
        }}
        onAction={(key) => onChange(key as Status)}
      >
        {statuses.map((item) => (
          <DropdownItem key={item} textValue={statusLabel(item)} className="text-primaryText">
            <div className="flex items-center gap-3">
              <StatusBadge status={item} />
              <span className="text-sm text-primaryText">{statusLabel(item)}</span>
            </div>
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  )
}
