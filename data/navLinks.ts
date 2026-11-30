import { CreditCard, FileText, PanelsLeftBottom } from "lucide-react"

import type { NavLink } from "@/types/navLinks"

export const navLinks: NavLink[] = [
  {
    label: "Resumes",
    href: "/",
    icon: FileText,
    tooltip: "Resumes",
    active: true,
    badge: { kind: "count", value: "4" },
  },
  {
    label: "Templates",
    icon: PanelsLeftBottom,
    tooltip: "Templates",
    disabled: true,
    badge: { kind: "pro", value: "PRO" },
  },
  {
    label: "Pricing",
    href: "#",
    icon: CreditCard,
    tooltip: "Pricing",
    badge: { kind: "price", value: "$5/yr" },
  },
]
