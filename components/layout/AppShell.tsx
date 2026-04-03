import { ReactNode } from "react"
import Sidebar from "@/components/layout/Sidebar"
import MobileNav from "@/components/layout/MobileNav"

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="min-h-screen pb-14 md:ml-[56px] md:pb-0">{children}</main>
      <MobileNav />
    </div>
  )
}
