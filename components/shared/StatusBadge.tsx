import { Check, Minus } from "@/components/shared/Icons"
import { Status } from "@/lib/types"

const styles: Record<Status, { label: string; color: string }> = {
  review: { label: "Review", color: "text-statusReview" },
  planned: { label: "Planned", color: "text-statusPlanned" },
  in_progress: { label: "In Progress", color: "text-statusProgress" },
  done: { label: "Done", color: "text-statusDone" },
  closed: { label: "Closed", color: "text-statusClosed" }
}

export function statusLabel(status: Status) {
  return styles[status].label
}

export default function StatusBadge({ status }: { status: Status }) {
  if (status === "review") {
    return (
      <span
        aria-label={styles[status].label}
        className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-dashed border-statusReview"
      />
    )
  }

  if (status === "planned") {
    return (
      <span
        aria-label={styles[status].label}
        className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-statusPlanned"
      />
    )
  }

  if (status === "in_progress") {
    return (
      <span aria-label={styles[status].label} className="relative inline-flex h-4 w-4 overflow-hidden rounded-full border border-statusProgress">
        <span className="absolute inset-y-0 left-0 w-1/2 bg-statusProgress" />
      </span>
    )
  }

  if (status === "done") {
    return (
      <span aria-label={styles[status].label} className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-statusDone text-base">
        <Check className="h-3 w-3 text-base" strokeWidth={3} />
      </span>
    )
  }

  return (
    <span aria-label={styles[status].label} className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-statusClosed text-base">
      <Minus className="h-3 w-3 text-base" strokeWidth={3} />
    </span>
  )
}
