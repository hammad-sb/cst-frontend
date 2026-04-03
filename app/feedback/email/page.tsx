"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import ExpandedMenu from "@/components/layout/ExpandedMenu"
import MobileNav from "@/components/layout/MobileNav"
import Sidebar from "@/components/layout/Sidebar"
import FeedbackList from "@/components/feedback/FeedbackList"
import { feedbackItems, messages } from "@/lib/data"

function FeedbackEmailInner() {
  const searchParams = useSearchParams()
  const compact = searchParams.get("compact") === "1"

  return (
    <div className="app-shell">
      {compact ? <Sidebar /> : null}
      <div className={`flex min-h-screen pb-14 md:pb-0 ${compact ? "md:ml-[56px]" : ""}`}>
        {!compact ? <ExpandedMenu /> : null}
        <div className="flex min-w-0 flex-1">
          <div className="flex-1">
            <FeedbackList items={feedbackItems} childHref={compact ? "/feedback/email" : "/feedback/email?compact=1"} />
          </div>
          {!compact ? (
            <aside className="hidden w-[170px] shrink-0 border-l border-border bg-panel xl:block">
              <div className="flex items-center gap-2 border-b border-border px-3 py-3">
                <div className="h-5 w-5 rounded-full bg-gradient-to-br from-pink-500 to-violet-500" />
                <span className="truncate text-[11px] font-medium text-primaryText">David Lee</span>
              </div>
              <div className="space-y-3 p-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`max-w-full rounded-lg px-3 py-3 text-[10px] leading-5 ${
                      message.sender === "self" ? "ml-3 bg-accentBlue text-white" : "mr-3 bg-card text-primaryText"
                    }`}
                  >
                    {message.type === "image" ? (
                      <div className="h-[72px] rounded-lg bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800" />
                    ) : (
                      <p>{message.text?.slice(0, 72)}...</p>
                    )}
                    <p className={`mt-1.5 text-[9px] ${message.sender === "self" ? "text-blue-100" : "text-mutedText"}`}>{message.time}</p>
                  </div>
                ))}
              </div>
            </aside>
          ) : null}
        </div>
      </div>
      <MobileNav />
    </div>
  )
}

export default function FeedbackEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-base text-primaryText p-4">Loading...</div>}>
      <FeedbackEmailInner />
    </Suspense>
  )
}
