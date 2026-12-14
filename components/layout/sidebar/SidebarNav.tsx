"use client"

import { LockKeyhole } from "lucide-react"
import { usePathname } from "next/navigation"

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { navLinks } from "@/data/navLinks"
import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import type { NavBadge } from "@/types/navLinks"

const navItemClass =
  "h-auto gap-3 rounded-xl px-3.5 py-2.5 text-sm leading-5 transition-all group-data-[collapsible=icon]:justify-center"

const navButtonClass = (active?: boolean, disabled?: boolean) => {
  if (active) {
    return `${navItemClass} bg-neutral-100 font-medium text-foreground`
  }

  if (disabled) {
    return `${navItemClass} cursor-not-allowed text-neutral-400 select-none hover:bg-transparent hover:text-neutral-400 aria-disabled:opacity-100`
  }

  return `${navItemClass} text-neutral-600 hover:bg-neutral-50 hover:text-foreground`
}

const navIconClass = (active?: boolean, disabled?: boolean) => {
  if (active) {
    return "shrink-0 text-brand"
  }

  if (disabled) {
    return "shrink-0 text-neutral-400"
  }

  return "shrink-0 text-neutral-400 transition-colors group-hover/menu-button:text-neutral-700"
}

const NavBadgeView = ({ badge }: { badge: NavBadge }) => {
  if (badge.kind === "count") {
    return (
      <span className="ml-auto rounded-full border border-neutral-200/60 bg-white px-2 py-0.5 font-mono text-[11px] leading-normal font-medium text-neutral-600 group-data-[collapsible=icon]:hidden">
        {badge.value}
      </span>
    )
  }

  if (badge.kind === "pro") {
    return (
      <span className="ml-auto flex shrink-0 items-center gap-1 rounded-full border border-amber-200/70 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium text-amber-700 group-data-[collapsible=icon]:hidden">
        <LockKeyhole
          className="shrink-0 text-amber-600"
          style={{ width: 10, height: 10 }}
        />
        <span className="pt-0.5">{badge.value}</span>
      </span>
    )
  }

  return (
    <span className="ml-auto font-mono text-[10px] text-neutral-400 group-data-[collapsible=icon]:hidden">
      {badge.value}
    </span>
  )
}

const isCurrent = (href: string | undefined, pathname: string) => {
  if (!href) return false
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export const SidebarNav = () => {
  const pathname = usePathname()
  const resumeCount = useListedResumeCount()

  return (
    <SidebarContent>
      <SidebarGroup className="mt-1 px-3 py-0">
        <SidebarGroupContent>
          <SidebarMenu className="gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon
              const active = isCurrent(link.href, pathname)

              return (
                <SidebarMenuItem key={link.label}>
                  <SidebarMenuButton
                    isActive={active}
                    aria-current={active ? "page" : undefined}
                    tooltip={link.tooltip}
                    aria-disabled={link.disabled || undefined}
                    tabIndex={link.disabled ? -1 : undefined}
                    onClick={
                      link.disabled
                        ? (event) => event.preventDefault()
                        : undefined
                    }
                    render={
                      link.href && !link.disabled ? (
                        <a href={link.href} />
                      ) : undefined
                    }
                    className={navButtonClass(active, link.disabled)}
                  >
                    <Icon
                      className={navIconClass(active, link.disabled)}
                      style={{ width: 18, height: 18 }}
                    />
                    <span className="truncate">{link.label}</span>
                    {link.badge ? (
                      <NavBadgeView
                        badge={
                          link.badge.kind === "count"
                            ? { ...link.badge, value: String(resumeCount) }
                            : link.badge
                        }
                      />
                    ) : null}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  )
}
