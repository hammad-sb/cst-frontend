"use client"

import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  DropdownPopover
} from "@heroui/react"
import { useState } from "react"
import AppShell from "@/components/layout/AppShell"
import StatsBar from "@/components/analytics/StatsBar"
import AnalyticsChart from "@/components/analytics/AnalyticsChart"
import AgentTable from "@/components/analytics/AgentTable"
import { ChevronDown } from "@/components/shared/Icons"

const dateRanges = ["7 Day", "14 Day", "28 Day", "90 Day"]

export default function AnalyticsPage() {
  const [range, setRange] = useState("28 Day")

  return (
    <AppShell>
      <div className="min-h-screen">
        <div className="flex items-center justify-between border-b border-border px-6 py-3">
          <h1 className="text-sm font-medium text-primaryText">Analytics</h1>
          <Dropdown>
            <DropdownTrigger>
              <button className="focus-ring flex items-center gap-2 text-[14px] font-medium text-primaryText">
                <span>{range}</span>
                <span className="flex flex-col leading-none text-mutedText">
                  <ChevronDown className="h-3 w-3 rotate-180" />
                  <ChevronDown className="h-3 w-3 -mt-1" />
                </span>
              </button>
            </DropdownTrigger>
            <DropdownPopover placement="bottom end">
              <DropdownMenu
                aria-label="Date range"
                className="min-w-28 bg-panel border-border"
                onAction={(key) => setRange(String(key))}
              >
                <DropdownItem id="7 Day" className="rounded-lg px-3 py-2 text-sm text-primaryText data-[hover=true]:bg-hover">7 Day</DropdownItem>
                <DropdownItem id="14 Day" className="rounded-lg px-3 py-2 text-sm text-primaryText data-[hover=true]:bg-hover">14 Day</DropdownItem>
                <DropdownItem id="28 Day" className="rounded-lg px-3 py-2 text-sm text-primaryText data-[hover=true]:bg-hover">28 Day</DropdownItem>
                <DropdownItem id="90 Day" className="rounded-lg px-3 py-2 text-sm text-primaryText data-[hover=true]:bg-hover">90 Day</DropdownItem>
              </DropdownMenu>
            </DropdownPopover>
          </Dropdown>
        </div>
        <StatsBar />
        <AnalyticsChart />
        {/* <AgentTable /> */}
      </div>
    </AppShell>
  )
}
