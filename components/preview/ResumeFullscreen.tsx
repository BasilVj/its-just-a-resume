"use client"

import { useState } from "react"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"

import { PreviewZoomBar } from "./PreviewZoomBar"
import { ResumePdfView } from "./ResumePdfView"

type ResumeFullscreenProps = {
  pdf: Uint8Array | null
  zoom: number
  status: string
  onClose: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  onFit: () => void
}

export const ResumeFullscreen = ({
  pdf,
  zoom,
  status,
  onClose,
  onZoomIn,
  onZoomOut,
  onFit,
}: ResumeFullscreenProps) => {
  const [pageCount, setPageCount] = useState(0)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume fullscreen preview"
      className="fixed inset-0 z-50 flex flex-col bg-neutral-100"
    >
      <header className="flex items-center justify-between border-b border-neutral-200/80 bg-white px-4 py-3">
        <h2 className="truncate text-sm font-semibold text-[#0c0d0e]">
          Untitled resume
        </h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onClose}
          className="h-8 gap-1.5 border-neutral-200 px-2.5 text-xs"
        >
          <X className="size-3.5" />
          Close
        </Button>
      </header>
      <div className="scrollbar-slim flex min-h-0 flex-1 justify-center overflow-auto px-4 py-8">
        <ResumePdfView
          pdf={pdf}
          zoom={zoom}
          status={status}
          onPageCount={setPageCount}
        />
      </div>
      <div className="flex justify-center px-4 pb-6">
        <PreviewZoomBar
          zoom={zoom}
          pageCount={pageCount}
          onZoomIn={onZoomIn}
          onZoomOut={onZoomOut}
          onFit={onFit}
        />
      </div>
    </div>
  )
}
