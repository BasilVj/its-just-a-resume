"use client"

import { PanelRight } from "lucide-react"

import { useCreateResume } from "@/components/home/CreateResumeProvider"
import { useSidebar } from "@/components/ui/sidebar"

export const MobileHeader = () => {
  const { toggleSidebar } = useSidebar()
  const { openCreateResume } = useCreateResume()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-neutral-200/80 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label="Open navigation menu"
        className="-ml-1 flex items-center justify-center rounded-xl p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-foreground"
      >
        <PanelRight size={18} />
      </button>
      <span className="text-[15px] font-bold tracking-tight text-foreground">
        it&apos;s just a resume.
      </span>
      <button
        type="button"
        title="New Resume"
        onClick={openCreateResume}
        className="flex size-8 items-center justify-center rounded-md bg-brand text-base font-bold text-brand-foreground shadow-sm transition-all hover:scale-105 active:scale-95"
      >
        +
      </button>
    </header>
  )
}
