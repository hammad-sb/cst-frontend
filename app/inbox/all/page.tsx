"use client"

import { useMemo, useState } from "react"
import { Drawer, DrawerBody, DrawerContent, DrawerHeader } from "@heroui/react"
import AppShell from "@/components/layout/AppShell"
import ConversationList from "@/components/inbox/ConversationList"
import ChatView from "@/components/inbox/ChatView"
import DetailsPanel from "@/components/details/DetailsPanel"
import { conversations, messages } from "@/lib/data"

export default function AllInboxPage() {
  const [selectedId, setSelectedId] = useState(conversations[2].id)
  const [tab, setTab] = useState<"inbox" | "mentions">("inbox")
  const [mobileView, setMobileView] = useState<"list" | "chat">("list")
  const [showDetails, setShowDetails] = useState(false)

  const selectedConversation = useMemo(
    () => conversations.find((item) => item.id === selectedId) ?? conversations[0],
    [selectedId]
  )

  return (
    <AppShell>
      <div className="flex h-[calc(100dvh-56px)] overflow-hidden md:h-[100dvh]">
        <div className={`${mobileView === "chat" ? "hidden md:flex" : "flex"} h-full w-full md:w-[280px] lg:w-conversation`}>
          <ConversationList
            conversations={conversations}
            selectedId={selectedId}
            onSelect={(id) => {
              setSelectedId(id)
              setMobileView("chat")
            }}
            tab={tab}
            onTabChange={setTab}
          />
        </div>
        <div className={`${mobileView === "list" ? "hidden md:flex" : "flex"} h-full min-w-0 flex-1 overflow-hidden`}>
          <ChatView
            conversation={selectedConversation}
            messages={messages}
            onClose={mobileView === "chat" ? () => setMobileView("list") : undefined}
            onShowDetails={() => setShowDetails(true)}
            primaryActionIcon="umbrella"
          />
          <DetailsPanel className="hidden lg:block" />
        </div>
      </div>
      <Drawer isOpen={showDetails} onOpenChange={setShowDetails} placement="right">
        <DrawerContent className="bg-panel">
          <DrawerHeader className="border-b border-border text-sm text-primaryText">Details</DrawerHeader>
          <DrawerBody className="p-0">
            <DetailsPanel />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </AppShell>
  )
}
