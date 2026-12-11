"use client"

import { ArrowRight, Check, Plus, Zap } from "lucide-react"

import { useCreateResume } from "@/components/home/CreateResumeProvider"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export const CreateResumeCard = () => {
  const { openCreateResume } = useCreateResume()

  return (
    <Card
      onClick={openCreateResume}
      className="group min-h-[460px] cursor-pointer items-center justify-center gap-0 rounded-3xl border-2 border-dashed border-neutral-300 bg-gradient-to-b from-white to-emerald-50/30 p-8 py-8 text-center shadow-none ring-0 transition-all duration-200 hover:border-emerald-500 hover:shadow-card"
    >
      <div className="mb-4 flex size-16 items-center justify-center rounded-2xl border border-neutral-200/90 bg-white text-foreground shadow-subtle transition-all group-hover:scale-110 group-hover:border-emerald-500 group-hover:bg-brand group-hover:text-brand-foreground">
        <Plus size={32} strokeWidth={2.25} />
      </div>
      <h3 className="text-xl font-bold text-foreground">Start a fresh one</h3>
      <p className="mt-2 max-w-xs text-xs leading-relaxed text-neutral-500">
        Choose between friendly form wizard or raw .tex Monaco editor. Zero
        alignment tragedies, guaranteed.
      </p>
      <div className="mt-6 flex w-full max-w-xs flex-col gap-2">
        <div className="flex items-center gap-2.5 rounded-xl border border-neutral-200/70 bg-white p-2.5 text-left shadow-2xs">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
            <Zap size={12} />
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-foreground">
              Live instant compile
            </span>
            <span className="text-[10px] text-neutral-500">
              Typesets in &lt;400ms in your browser
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-neutral-200/70 bg-white p-2.5 text-left shadow-2xs">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
            <Check size={12} />
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-foreground">
              100% ATS Parser Safe
            </span>
            <span className="text-[10px] text-neutral-500">
              Recruiters read clean text, never junk
            </span>
          </div>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={openCreateResume}
        className="mt-6 h-auto gap-1.5 rounded-xl border-neutral-200/90 bg-white px-5 py-2 text-xs font-semibold shadow-subtle group-hover:border-transparent group-hover:bg-primary group-hover:text-primary-foreground"
      >
        <span>Create new resume</span>
        <ArrowRight size={14} />
      </Button>
    </Card>
  )
}
