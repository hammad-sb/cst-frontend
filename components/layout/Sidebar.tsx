"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Tooltip } from "@heroui/react"
import { BarChart2, BookOpen, Clock, Heart, Inbox, Umbrella } from "@/components/shared/Icons"

const topLinks = [
  { href: "/inbox", label: "Inbox", icon: Clock },
  { href: "/inbox/all", label: "All Inbox", icon: Inbox },
  { href: "/case", label: "Case", icon: Umbrella }
]

const bottomLinks = [
  { href: "/help-center", label: "Help Center", icon: BookOpen },
  { href: "/feedback", label: "Feedback", icon: Heart },
  { href: "/analytics", label: "Analytics", icon: BarChart2 }
]

export default function Sidebar() {
  const pathname = usePathname()

  const linkClass = (href: string) =>
    `flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 ${
      pathname === href || pathname.startsWith(`${href}/`) ? "text-white" : "text-mutedText hover:text-primaryText"
    }`

  return (
    <nav className="fixed left-0 top-0 hidden h-screen w-sidebar border-r border-border bg-panel lg:flex md:flex">
      <div className="flex w-full flex-col items-center justify-between py-4">
        <div className="flex flex-col items-center gap-6">
          <Link href="/inbox" className="focus-ring flex h-7 w-7 items-center justify-center rounded-full bg-accentBlue text-white">
            <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
              <path
                d="M8.5 16.5c2.3 2.35 4.95 3.55 7.95 3.55 3 0 5.66-1.2 7.95-3.55"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="square"
              />
            </svg>
          </Link>
          <div className="flex flex-col gap-3">
            {topLinks.map(({ href, label, icon: Icon }) => (
              <Tooltip key={href}>
                <Tooltip.Trigger>
                  <Link href={href} className={linkClass(href)}>
                    <Icon className="h-4 w-4" />
                  </Link>
                </Tooltip.Trigger>
                <Tooltip.Content placement="right">
                  {label}
                </Tooltip.Content>
              </Tooltip>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {bottomLinks.map(({ href, label, icon: Icon }) => (
            <Tooltip key={href}>
              <Tooltip.Trigger>
                <Link href={href} className={linkClass(href)}>
                  <Icon className="h-4 w-4" />
                </Link>
              </Tooltip.Trigger>
              <Tooltip.Content placement="right">
                {label}
              </Tooltip.Content>
            </Tooltip>
          ))}
        </div>
      </div>
    </nav>
  )
}
