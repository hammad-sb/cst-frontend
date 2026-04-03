"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart2, BookOpen, Heart, Inbox, Umbrella } from "@/components/shared/Icons"

const navItems = [
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/case", label: "Case", icon: Umbrella },
  { href: "/feedback", label: "Feedback", icon: Heart },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/help-center", label: "Help", icon: BookOpen }
]

export default function MobileNav() {
  const pathname = usePathname()

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-panel md:hidden">
      <div className="grid h-14 grid-cols-5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`)
          return (
            <Link
              key={href}
              href={href}
              className={`focus-ring flex flex-col items-center justify-center gap-1 text-[11px] transition-colors duration-150 ${
                active ? "text-primaryText" : "text-mutedText hover:text-primaryText"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
