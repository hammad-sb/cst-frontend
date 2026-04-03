import { analyticsStats } from "@/lib/data"

export default function StatsBar() {
  return (
    <section className="grid gap-4 border-b border-border px-6 py-4 sm:grid-cols-3">
      {analyticsStats.map((stat) => (
        <div key={stat.label} className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="text-sm text-mutedText">{stat.label}</p>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                stat.changeType === "positive"
                  ? "bg-badgePositiveBg text-badgePositiveText"
                  : "bg-badgeNegativeBg text-badgeNegativeText"
              }`}
            >
              {stat.change}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[33px] font-medium leading-none text-primaryText">{stat.value}</span>
          </div>
        </div>
      ))}
    </section>
  )
}
