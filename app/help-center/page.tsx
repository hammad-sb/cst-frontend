"use client"

import Link from "next/link"
import { Input } from "@heroui/react"
import { useMemo, useState } from "react"
import AppShell from "@/components/layout/AppShell"
import { ChevronRight, Search } from "@/components/shared/Icons"
import { helpCenterCategories } from "@/lib/data"

export default function HelpCenterPage() {
  const [query, setQuery] = useState("")
  const results = useMemo(
    () => helpCenterCategories.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    [query]
  )

  return (
    <AppShell>
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-xl">
          <h1 className="mb-3 text-base font-medium text-primaryText">How can help you?</h1>
          <div className="relative flex items-center">
            <span className="absolute left-3 z-10">
              <Search className="h-4 w-4 text-mutedText" />
            </span>
            <Input
              aria-label="Search help center"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full bg-card h-12 rounded-lg pl-10 px-4 focus:ring-2 focus:ring-accentBlue outline-none text-primaryText"
            />
          </div>
          <div className="mt-4">
            {results.map((item) => (
              <Link
                key={item.slug}
                href={`/help-center/${item.slug}`}
                className="focus-ring flex items-center justify-between border-b border-border px-1 py-3 text-sm text-primaryText transition-colors duration-150 hover:bg-hover"
              >
                <span>{item.label}</span>
                <ChevronRight className="h-4 w-4 text-mutedText" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
