"use client"

import { PanelLeft, PanelRight } from "lucide-react"

import { SidebarHeader, useSidebar } from "@/components/ui/sidebar"

export const SidebarBrand = () => {
  const { state, toggleSidebar } = useSidebar()

  return (
    <SidebarHeader className="h-20 flex-row items-center justify-between gap-2 border-b border-neutral-100 px-6 py-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
      <a
        href="/"
        className="text-[17px] font-bold tracking-tight text-foreground group-data-[collapsible=icon]:hidden"
      >
        it&apos;s just a resume.
      </a>
      <button
        type="button"
        onClick={toggleSidebar}
        title="Toggle Sidebar"
        className="flex items-center justify-center rounded-lg p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-foreground"
      >
        {state === "collapsed" ? (
          <PanelRight size={18} />
        ) : (
          <PanelLeft size={18} />
        )}
      </button>
    </SidebarHeader>
  )
}
