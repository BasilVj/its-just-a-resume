"use client"

import { Plus, Upload } from "lucide-react"

import { useCreateResume } from "@/components/home/CreateResumeProvider"
import { Button } from "@/components/ui/button"

export const HomeHeader = () => {
  const { openCreateResume, openImportResume } = useCreateResume()

  return (
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div className="max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-emerald-800">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          All your tailored versions
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          All your resumes. Zero alignment tragedies.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 md:text-base">
          Because having 4 slightly different resumes for 4 slightly different
          jobs shouldn&apos;t feel like wrestling a printer.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={openImportResume}
          className="h-10 gap-2 rounded-xl border-neutral-200/80 bg-white px-4 text-sm font-medium shadow-subtle hover:scale-[1.01] hover:bg-neutral-50"
        >
          <Upload size={18} className="text-neutral-500" />
          <span>Import .tex file</span>
          <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-600">
            1/5 used
          </span>
        </Button>
        <Button
          type="button"
          onClick={openCreateResume}
          className="group/create h-10 gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-button hover:scale-[1.02] hover:bg-brand-hover active:scale-[0.99]"
        >
          <Plus
            size={18}
            strokeWidth={2.25}
            className="transition-transform group-hover/create:rotate-90"
          />
          <span>Create New Resume</span>
        </Button>
      </div>
    </div>
  )
}
