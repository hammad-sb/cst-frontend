"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart2, BookOpen, Clock, Heart, Inbox, Umbrella } from "@/components/shared/Icons"

const sections = [
  { label: "Inbox", href: "/inbox", icon: Clock },
  { label: "All Inbox", href: "/inbox/all", icon: Inbox },
  { label: "Case", href: "/case", icon: Umbrella },
  { label: "Help Center", href: "/help-center", icon: BookOpen },
  { label: "Feedback", href: "/feedback", icon: Heart },
  { label: "Analytics", href: "/analytics", icon: BarChart2 }
]

export default function ExpandedMenu() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-[165px] border-r border-border bg-panel md:block">
      <div className="flex h-full flex-col justify-between px-3 py-4">
        <div className="space-y-1">
          <div className="mb-4 flex items-center gap-1.5 px-0.5">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accentBlue text-white">
              <svg viewBox="0 0 32 32" className="h-3 w-3" fill="none">
                <path
                  d="M8.5 16.5c2.3 2.35 4.95 3.55 7.95 3.55 3 0 5.66-1.2 7.95-3.55"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="square"
                />
              </svg>
            </div>
            <span className="text-[10px] text-primaryText">⌄</span>
          </div>
          {sections.slice(0, 3).map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`focus-ring flex items-center gap-2 rounded-lg px-1 py-1.5 text-[12px] transition-colors duration-150 ${
                pathname === href || pathname.startsWith(`${href}/`)
                  ? "text-primaryText"
                  : "text-mutedText hover:text-primaryText"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
        </div>
        <div className="space-y-1">
          {sections.slice(3).map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`focus-ring flex items-center gap-2 rounded-lg px-1 py-1.5 text-[12px] transition-colors duration-150 ${
                pathname === href || pathname.startsWith(`${href}/`)
                  ? "text-primaryText"
                  : "text-mutedText hover:text-primaryText"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  )
}
