"use client"

import { Minus, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "cn"

type PreviewZoomBarProps = {
  zoom: number
  pageCount: number
  onZoomIn: () => void
  onZoomOut: () => void
  onFit: () => void
  className?: string
}

export const PreviewZoomBar = ({
  zoom,
  pageCount,
  onZoomIn,
  onZoomOut,
  onFit,
  className,
}: PreviewZoomBarProps) => {
  const pageLabel = `${pageCount} ${pageCount === 1 ? "Page" : "Pages"}`
  return (
    <div
      className={cn(
        "grid w-full max-w-[560px] grid-cols-[1fr_auto_1fr] items-center rounded-md border border-neutral-200/80 bg-white px-2 py-1 text-[#0c0d0e] shadow-card sm:px-3",
        className
      )}
    >
      <div className="flex items-center gap-0.5">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          title="Zoom out"
          disabled={zoom <= 60}
          onClick={onZoomOut}
          className="rounded-full text-[#0c0d0e] hover:bg-neutral-100 hover:text-[#0c0d0e]"
        >
          <Minus />
        </Button>
        <span className="min-w-12 text-center font-mono text-xs select-none">
          {zoom}%
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          title="Zoom in"
          disabled={zoom >= 150}
          onClick={onZoomIn}
          className="rounded-full text-[#0c0d0e] hover:bg-neutral-100 hover:text-[#0c0d0e]"
        >
          <Plus />
        </Button>
        <span className="mx-1.5 h-4 w-px bg-neutral-200" />
      </div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onFit}
        className="h-7 rounded-full px-2 font-mono text-[11px] text-[#0c0d0e] hover:bg-neutral-100 hover:text-[#0c0d0e]"
      >
        Fit to Page
      </Button>
      <div className="flex items-center justify-end">
        <span className="mx-1.5 h-4 w-px bg-neutral-200" />
        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          {pageLabel}
        </span>
      </div>
    </div>
  )
}
