import { ReactNode, SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number
  strokeWidth?: number
}

function IconBase({
  children,
  size = 24,
  strokeWidth = 2,
  className,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  )
}

export function Clock(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconBase>
  )
}

export function Inbox(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 5h16v10l-3 4H7l-3-4V5Z" />
      <path d="M4 13h4l2 3h4l2-3h4" />
    </IconBase>
  )
}

export function MessageCircle(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 18l-3 2 1-4a8 8 0 1 1 3 2Z" />
    </IconBase>
  )
}

export function Umbrella(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3a8 8 0 0 0-8 8h16a8 8 0 0 0-8-8Z" />
      <path d="M12 11v6a2 2 0 1 1-4 0" />
      <path d="M8 11a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      <path d="M4 11a2 2 0 0 0 4 0" />
    </IconBase>
  )
}

export function BookOpen(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H10v16H4.5A2.5 2.5 0 0 0 2 22Z" />
      <path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H14v16h5.5A2.5 2.5 0 0 1 22 22Z" />
    </IconBase>
  )
}

export function Heart(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 20-1.4-1.3C5.4 14 2 11 2 7.3 2 4.6 4 2.5 6.7 2.5c1.6 0 3.1.7 4.3 1.9 1.2-1.2 2.7-1.9 4.3-1.9C18 2.5 20 4.6 20 7.3c0 3.7-3.4 6.7-8.6 11.4Z" />
    </IconBase>
  )
}

export function BarChart2(props: IconProps) {
  return (
    <IconBase {...props}>
      <line x1="6" x2="6" y1="20" y2="10" />
      <line x1="12" x2="12" y1="20" y2="4" />
      <line x1="18" x2="18" y1="20" y2="14" />
      <path d="M3 20h18" />
    </IconBase>
  )
}

export function Search(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </IconBase>
  )
}

export function ChevronDown(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  )
}

export function ChevronRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m9 6 6 6-6 6" />
    </IconBase>
  )
}

export function ChevronsUpDown(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </IconBase>
  )
}

export function Bell(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 1 1 10 0v3.2a2 2 0 0 0 .6 1.4L19 17h-4" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </IconBase>
  )
}

export function MoreVertical(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
    </IconBase>
  )
}

export function Paperclip(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m9 17 6.5-6.5a3 3 0 1 0-4.2-4.2L4.8 12.8a5 5 0 1 0 7.1 7.1L18 13.8" />
    </IconBase>
  )
}

export function Smile(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" x2="9.01" y1="9" y2="9" />
      <line x1="15" x2="15.01" y1="9" y2="9" />
    </IconBase>
  )
}

export function Sparkles(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6Z" />
      <path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8Z" />
    </IconBase>
  )
}

export function Link2(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 13a5 5 0 0 0 7.1 0l1.4-1.4a5 5 0 0 0-7.1-7.1L10 5" />
      <path d="M14 11a5 5 0 0 0-7.1 0L5.5 12.4a5 5 0 0 0 7.1 7.1L14 19" />
    </IconBase>
  )
}

export function ArrowUpRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </IconBase>
  )
}

export function Check(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m5 12 4 4L19 6" />
    </IconBase>
  )
}

export function Minus(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M5 12h14" />
    </IconBase>
  )
}

export function Circle(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
    </IconBase>
  )
}
