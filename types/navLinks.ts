import type { LucideIcon } from "lucide-react"

export type NavBadge =
  | { kind: "count"; value: string }
  | { kind: "pro"; value: string }
  | { kind: "price"; value: string }

export type NavLink = {
  label: string
  href?: string
  icon: LucideIcon
  tooltip: string
  active?: boolean
  disabled?: boolean
  badge?: NavBadge
}
