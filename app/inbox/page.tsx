"use client"

import { Button } from "@heroui/react"
import AppShell from "@/components/layout/AppShell"
import { Clock } from "@/components/shared/Icons"

export default function InboxPage() {
  return (
    <AppShell>
      <div className="flex min-h-screen">
        <aside className="relative hidden w-[248px] border-r border-border bg-panel md:flex">
          <div className="absolute left-7 top-[250px] w-[178px]">
            <div className="mb-5 flex h-4 w-4 items-center justify-center rounded-full border border-white/80 text-white">
              <Clock className="h-2.5 w-2.5" />
            </div>
            <h1 className="text-[15px] font-semibold leading-5 text-primaryText">Start handling conversations</h1>
            <p className="mt-2 text-[13px] leading-6 text-mutedText">
              We&apos;ll fetch new messages and keep conversations updated automatically.
            </p>
            <Button
              color="primary"
              radius="full"
              className="mt-5 h-8 min-w-0 bg-accentBlue px-5 text-sm font-medium text-white shadow-none"
            >
              Start
            </Button>
          </div>
        </aside>
        <div className="flex flex-1 items-center justify-center px-6 md:px-0">
          <div className="md:hidden rounded-lg border border-border bg-panel p-8 text-center">
            <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-mutedText">
              <Clock className="h-4 w-4" />
            </div>
            <h1 className="text-base font-medium text-primaryText">Start handling conversations</h1>
            <p className="mt-2 text-sm leading-6 text-mutedText">
              We&apos;ll fetch new messages and keep conversations updated automatically.
            </p>
            <Button color="primary" radius="full" className="mt-5 h-8 min-w-0 px-5 text-sm">
              Start
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
