"use client"

import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts"
import { analyticsChartData } from "@/lib/data"

function CustomTooltip({
  active,
  payload,
  label
}: {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className="rounded-lg bg-border p-3 text-xs text-primaryText shadow-lg">
      <p className="mb-2 text-mutedText">{label}</p>
      {payload.map((item) => (
        <div key={item.name} className="flex items-center justify-between gap-4">
          <span>{item.name}</span>
          <span>{item.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

export default function AnalyticsChart() {
  return (
    <div className="h-[260px] px-3 py-5 sm:px-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={analyticsChartData} margin={{ top: 10, right: 18, left: -8, bottom: 0 }}>
          <XAxis
            dataKey="date"
            tick={{ fill: "#6b7280", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            hide
          />
          <YAxis
            tick={{ fill: "#6b7280", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            ticks={[0, 1000, 3000, 5000, 10000, 15000]}
            tickFormatter={(value) => {
              if (value === 0) return "0"
              if (value >= 1000) return `${value / 1000}K`
              return String(value)
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="open" stroke="#ffffff" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="closed" stroke="#005fff" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
