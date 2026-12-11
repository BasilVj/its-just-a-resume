"use client"

import { ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"

type PreviewPaneMetaProps = {
  compiled: boolean
  onFullPreview: () => void
}

export const PreviewPaneMeta = ({
  compiled,
  onFullPreview,
}: PreviewPaneMetaProps) => {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-neutral-500">
      <span className="flex items-center gap-1.5">
        <span
          className={
            compiled
              ? "size-2 rounded-full bg-emerald-500"
              : "size-2 rounded-full bg-neutral-300"
          }
        />
        {compiled ? "Preview ready" : "Waiting for compile"}
      </span>
      <div className="flex items-center gap-2">
        <span className="rounded-sm border border-[#ededed] bg-[#f7f7f7] px-2 py-0.5 font-medium text-[#0c0d0e]">
          Letter 8.5 × 11
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          title="Open fullscreen resume"
          onClick={onFullPreview}
          className="h-6 gap-1 rounded-sm border-[#ededed] bg-[#f7f7f7] px-2 font-mono text-[11px] text-[#0c0d0e] shadow-none hover:bg-[#efefef]"
        >
          <ExternalLink className="size-3.5" />
          Full Preview
        </Button>
      </div>
    </div>
  )
}
