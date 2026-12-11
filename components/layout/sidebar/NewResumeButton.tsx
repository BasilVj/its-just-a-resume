"use client"

import { useCreateResume } from "@/components/home/CreateResumeProvider"

export const NewResumeButton = () => {
  const { openCreateResume } = useCreateResume()

  return (
    <div className="p-4 pt-5 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
      <button
        type="button"
        title="New Resume"
        onClick={openCreateResume}
        className="group/new-resume flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-zinc-800 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:shrink-0 group-data-[collapsible=icon]:px-0"
      >
        <span className="flex size-5 items-center justify-center rounded-md bg-emerald-400/20 text-base leading-none font-bold text-brand transition-all group-hover/new-resume:bg-brand group-hover/new-resume:text-primary">
          +
        </span>
        <span className="group-data-[collapsible=icon]:hidden">New Resume</span>
        <span className="ml-auto rounded bg-neutral-800 px-1.5 py-0.5 font-mono text-[10px] leading-5 text-neutral-400 group-data-[collapsible=icon]:hidden">
          ⌘N
        </span>
      </button>
    </div>
  )
}
