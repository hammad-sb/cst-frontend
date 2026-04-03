import AppShell from "@/components/layout/AppShell"
import FeedbackList from "@/components/feedback/FeedbackList"
import { feedbackItems } from "@/lib/data"

export default function FeedbackPage() {
  return (
    <AppShell>
      <div className="min-h-screen">
        <FeedbackList items={feedbackItems} childHref="/feedback/email?compact=1" />
      </div>
    </AppShell>
  )
}
