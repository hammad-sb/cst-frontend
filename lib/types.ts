export type Status = "review" | "planned" | "in_progress" | "done" | "closed"

export interface Conversation {
  id: number
  name: string
  subject: string
  time: string
  unread: boolean
  active?: boolean
  avatarGradient: string
}

export interface Message {
  id: number
  sender: "self" | "other"
  text?: string
  type?: "image"
  time: string
}

export interface FeedbackItem {
  id: number
  count: number
  status: Status
  title: string
  expanded?: boolean
  subItems?: string[]
}

export interface AgentStat {
  agent: string
  replied: string
  responseTime: string
  kpi: string
}

export interface HelpCenterCategory {
  label: string
  slug: string
}

export interface AnalyticsStat {
  label: string
  value: string
  change: string
  changeType: "positive" | "negative"
}

export interface AnalyticsPoint {
  date: string
  open: number
  closed: number
}
