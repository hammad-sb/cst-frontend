"use client"

import Link from "next/link"
import { Button, BreadcrumbsItem, Breadcrumbs } from "@heroui/react"
import AppShell from "@/components/layout/AppShell"
import { ChevronDown, ChevronRight, Minus, Search, Umbrella } from "@/components/shared/Icons"
import { articleParagraphs } from "@/lib/data"

const childItems = ["Explore Demos", "Feedback Culture", "Changelog Activity", "Survey", "Manage Flow"]
const categories = [
  "Getting Started",
  "Academy",
  "Feedback & Roadmaps",
  "Support Platform",
  "Help Center",
  "Changelog",
  "Users",
  "Branding",
  "Developers",
  "Integrations"
]

export default function HelpCenterArticlePage() {
  return (
    <AppShell>
      <div className="flex min-h-screen">
        <aside className="hidden w-[240px] shrink-0 border-r border-border bg-panel md:block">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h1 className="text-sm font-medium text-primaryText">Help Center</h1>
            <Button isIconOnly variant="ghost" className="border-none h-8 min-w-8 text-mutedText hover:bg-transparent hover:text-primaryText">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="px-4 py-2">
            <div className="space-y-1">
              <button className="flex w-full items-center justify-between py-1.5 text-left text-sm text-mutedText transition-colors duration-150 hover:text-primaryText">
                <span>Getting Started</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <div className="flex items-center justify-between py-1.5 text-sm text-primaryText">
                <span>Academy</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1 pl-4">
                {childItems.map((item) => {
                  const active = item === "Feedback Culture"
                  return (
                    <Link
                      key={item}
                      href={active ? "/help-center/academy" : `/help-center/${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className={`block py-1 text-[13px] transition-colors duration-150 ${
                        active ? "font-semibold text-primaryText" : "text-mutedText hover:text-primaryText"
                      }`}
                    >
                      {item}
                    </Link>
                  )
                })}
              </div>
            </div>
            <div className="mt-3 space-y-1">
              {categories.slice(2).map((item) => (
                <button
                  key={item}
                  className="flex w-full items-center justify-between py-1.5 text-left text-sm text-mutedText transition-colors duration-150 hover:text-primaryText"
                >
                  <span>{item}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>
        </aside>
        <article className="flex-1">
          <div className="border-b border-border px-8 py-4">
            <div className="mx-auto max-w-[560px] lg:ml-[230px] lg:mr-0 lg:max-w-[560px]">
              <Breadcrumbs className="text-sm text-mutedText">
                <BreadcrumbsItem className="text-mutedText">Home</BreadcrumbsItem>
                <BreadcrumbsItem className="text-primaryText">Academy</BreadcrumbsItem>
              </Breadcrumbs>
            </div>
          </div>
          <div className="mx-auto max-w-[560px] px-8 py-5 lg:ml-[230px] lg:mr-0 lg:max-w-[560px]">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-[15px] font-semibold text-primaryText">Feedback Culture</h2>
              <div className="flex items-center gap-1">
                <Button isIconOnly variant="ghost" className="h-6 min-w-6 p-0 border-none text-[#c4c5d1] hover:bg-transparent hover:text-white">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M8 10.5c1 1.1 2.4 1.7 4 1.7s3-.6 4-1.7" />
                    </svg>
                  </span>
                </Button>
                <Button isIconOnly variant="ghost" className="h-6 min-w-6 p-0 border-none text-[#c4c5d1] hover:bg-transparent hover:text-white">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current">
                    <Minus className="h-3 w-3" />
                  </span>
                </Button>
                <Button isIconOnly variant="ghost" className="h-6 min-w-6 p-0 border-none text-[#c4c5d1] hover:bg-transparent hover:text-white">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current">
                    <Umbrella className="h-3 w-3" />
                  </span>
                </Button>
              </div>
            </div>
            <div className="mb-4 h-[320px] w-full rounded-xl bg-card" />
            <div className="space-y-5 text-sm leading-8 text-primaryText">
              {articleParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>
      </div>
    </AppShell>
  )
}
