"use client"

import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

type LatexFlowFooterProps = {
  compiling: boolean
  onSwitchToForm: () => void
  onPreview: () => void
  onLaunch: () => void
}

export const LatexFlowFooter = ({
  compiling,
  onSwitchToForm,
  onPreview,
  onLaunch,
}: LatexFlowFooterProps) => {
  return (
    <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={onSwitchToForm}
        className="text-left text-sm text-neutral-500 hover:text-neutral-800"
      >
        Prefer a non-code approach?{" "}
        <span className="font-medium text-neutral-800">
          Switch to Guided Form Flow
          <ArrowRight className="ml-1 inline size-3.5" />
        </span>
      </button>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={compiling}
          onClick={onPreview}
          className="h-9 rounded-lg border-neutral-200 bg-white px-3.5 text-xs font-semibold"
        >
          Preview PDF Draft
        </Button>
        <Button
          type="button"
          onClick={onLaunch}
          className="h-9 gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          Create & Launch Editor
          <ArrowRight className="size-3.5" />
        </Button>
      </div>
    </div>
  )
}
