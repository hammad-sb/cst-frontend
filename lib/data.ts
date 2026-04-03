import {
  AgentStat,
  AnalyticsPoint,
  AnalyticsStat,
  Conversation,
  FeedbackItem,
  HelpCenterCategory,
  Message
} from "@/lib/types"

export const conversations: Conversation[] = [
  { id: 1, name: "Michael Curry", subject: "Flash Sale for 48 Hours Only", time: "10:21 AM", unread: true, avatarGradient: "from-fuchsia-500 to-rose-500" },
  { id: 2, name: "Sarah Johnson", subject: "New Product Launch Announcement", time: "9:15 AM", unread: true, avatarGradient: "from-sky-500 to-cyan-400" },
  { id: 3, name: "David Lee", subject: "Weekly Team Meeting Reminder", time: "Dec 14", unread: false, active: true, avatarGradient: "from-pink-500 to-violet-500" },
  { id: 4, name: "Emma Stone", subject: "Quarterly Budget Review", time: "Dec 12", unread: false, avatarGradient: "from-emerald-500 to-teal-500" },
  { id: 5, name: "Liam Brown", subject: "Feedback Request on Project X", time: "Dec 12", unread: false, avatarGradient: "from-orange-500 to-amber-400" },
  { id: 6, name: "Olivia Wang", subject: "Office Holiday Party Details", time: "Dec 8", unread: false, avatarGradient: "from-green-500 to-blue-500" },
  { id: 7, name: "James Smith", subject: "Client Presentation Prep", time: "Dec 4", unread: false, avatarGradient: "from-red-500 to-orange-500" },
  { id: 8, name: "Sophia Martinez", subject: "Annual Performance Review Time", time: "Nov 28", unread: false, avatarGradient: "from-violet-400 to-fuchsia-300" },
  { id: 9, name: "William Johnson", subject: "New Training Program Launch", time: "Nov 27", unread: false, avatarGradient: "from-orange-400 to-rose-400" },
  { id: 10, name: "Emma Stone", subject: "Quarterly Budget Review", time: "Dec 12", unread: false, avatarGradient: "from-emerald-300 to-green-200" },
  { id: 11, name: "Liam Brown", subject: "Feedback Request on Project X", time: "Dec 12", unread: false, avatarGradient: "from-yellow-300 to-orange-300" },
  { id: 12, name: "Olivia Wang", subject: "Office Holiday Party Details", time: "Dec 8", unread: false, avatarGradient: "from-lime-300 to-cyan-300" },
  { id: 13, name: "James Smith", subject: "Client Presentation Prep", time: "Dec 4", unread: false, avatarGradient: "from-orange-300 to-red-300" },
  { id: 14, name: "Sophia Martinez", subject: "Annual Performance Review Time", time: "Nov 28", unread: false, avatarGradient: "from-fuchsia-300 to-indigo-300" },
  { id: 15, name: "William Johnson", subject: "New Training Program Launch", time: "Nov 27", unread: false, avatarGradient: "from-rose-300 to-orange-300" }
]

export const messages: Message[] = [
  {
    id: 1,
    sender: "other",
    text: "Over the past weeks and months, an incredible amount work has gone into bringing this product to life. from early ideas and strategy sessions to design.",
    time: "Today, 10:21 AM"
  },
  { id: 2, sender: "other", type: "image", time: "Today, 10:22 AM" },
  {
    id: 3,
    sender: "other",
    text: "Made this possibles launches happen.",
    time: "Today, 10:22 AM"
  },
  {
    id: 4,
    sender: "self",
    text: "Over the past weeks and months, an incredible amount work has gone into bringing this product to life. from early ideas and strategy sessions to design.",
    time: "Today, 10:21 AM"
  }
]

export const feedbackItems: FeedbackItem[] = [
  { id: 1, count: 81, status: "in_progress", title: "Notion Integration" },
  { id: 2, count: 81, status: "review", title: "Improve app startup metrics" },
  { id: 3, count: 81, status: "review", title: "Add startup regression alert" },
  { id: 4, count: 81, status: "review", title: "Smooth vehicle position updates during slow networks" },
  { id: 5, count: 81, status: "planned", title: "Reduce ETA jitter" },
  {
    id: 6,
    count: 81,
    status: "planned",
    title: "Handle GPS dropouts gracefully",
    expanded: true,
    subItems: [
      "Quick update regarding your recent request",
      "Important details you might want to check today",
      "A small reminder about your action",
      "Here's what you need to know right now"
    ]
  },
  { id: 7, count: 81, status: "in_progress", title: "Optimize map tile loading on initial app open" },
  { id: 8, count: 81, status: "in_progress", title: "Prevent duplicate ride requests on poor networks" },
  { id: 9, count: 81, status: "done", title: "Improve fallback experience during unexpected stops" },
  { id: 10, count: 81, status: "done", title: "Reduce unnecessary map re-rendering" },
  { id: 11, count: 81, status: "closed", title: "Clean up deprecated APIs used by the rider app" },
  { id: 12, count: 81, status: "closed", title: "Speed up CI pipelines for mobile builds" }
]

export const agentStats: AgentStat[] = [
  { agent: "Jessica Milller", replied: "1,501", responseTime: "42.5", kpi: "89%" },
  { agent: "Olivia Bennett", replied: "1,340", responseTime: "51.4", kpi: "85%" },
  { agent: "Sophia Turner", replied: "920", responseTime: "55.1", kpi: "75%" },
  { agent: "Ethan Walker", replied: "802", responseTime: "77.0", kpi: "58%" },
  { agent: "Amelia Scott", replied: "420", responseTime: "81.9", kpi: "42%" }
]

export const helpCenterCategories: HelpCenterCategory[] = [
  { label: "Getting Started", slug: "getting-started" },
  { label: "Academy", slug: "academy" },
  { label: "Feedback & Roadmaps", slug: "feedback-roadmaps" },
  { label: "Support Platform", slug: "support-platform" },
  { label: "Help Center", slug: "help-center" },
  { label: "Changelog", slug: "changelog" },
  { label: "Users", slug: "users" },
  { label: "Branding", slug: "branding" },
  { label: "Developers", slug: "developers" },
  { label: "Integrations", slug: "integrations" }
]

export const analyticsStats: AnalyticsStat[] = [
  { label: "Open", value: "4,120", change: "+8%", changeType: "positive" },
  { label: "Closed", value: "87,100", change: "+11%", changeType: "positive" },
  { label: "Response Time", value: "49.20", change: "-5%", changeType: "negative" }
]

export const analyticsChartData: AnalyticsPoint[] = [
  { date: "01.01.2025", open: 2400, closed: 7200 },
  { date: "03.01.2025", open: 3900, closed: 8200 },
  { date: "05.01.2025", open: 3200, closed: 7800 },
  { date: "07.01.2025", open: 4100, closed: 8600 },
  { date: "09.01.2025", open: 5300, closed: 9400 },
  { date: "11.01.2025", open: 4800, closed: 9100 },
  { date: "13.01.2025", open: 6200, closed: 10900 },
  { date: "15.01.2025", open: 5800, closed: 10300 },
  { date: "17.01.2025", open: 7100, closed: 11900 },
  { date: "19.01.2025", open: 6800, closed: 11400 },
  { date: "21.01.2025", open: 8200, closed: 12600 },
  { date: "23.01.2025", open: 7700, closed: 13200 },
  { date: "25.01.2025", open: 4120, closed: 8710 },
  { date: "27.01.2025", open: 9300, closed: 13800 },
  { date: "29.01.2025", open: 8600, closed: 13400 },
  { date: "31.01.2025", open: 10100, closed: 14400 },
  { date: "02.02.2025", open: 9800, closed: 14150 },
  { date: "04.02.2025", open: 11300, closed: 14820 },
  { date: "06.02.2025", open: 10600, closed: 14500 },
  { date: "08.02.2025", open: 12100, closed: 15100 }
]

export const articleParagraphs = [
  "Lorem ipsum dolor sit amet. Vel natus sint in consequatur nihil qui quae accusantium et corporis consectetur hic nihil esse et deserunt adipisci et aspernatur quae!",
  "Et galisum voluptatem et quia recusandae vel galisum quasi nam nihil aliquid aut reiciendis numquam eos dolorem praesentium. In modi quis qui dolore laboriosam vel quas internos.",
  "Qui libero internos et internos veniam qui commodi minus eos tempora quisquam. Ut quas galisum et ipsa incidunt et laboriosam voluptas eos internos quos.",
  "Aut soluta omnis ut dicta odit hic perferendis rerum nam beatae sunt id expedita sint eos consequatur sint aut aliquid harum."
]
