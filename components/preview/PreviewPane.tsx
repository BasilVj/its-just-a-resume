"use client"

import { useState } from "react"

import { PreviewPaneMeta } from "./PreviewPaneMeta"
import { PreviewZoomBar } from "./PreviewZoomBar"
import { ResumePdfView } from "./ResumePdfView"

type PreviewPaneProps = {
  pdf: Uint8Array | null
  zoom: number
  status: string
  onFullPreview: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  onFit: () => void
}

export const PreviewPane = ({
  pdf,
  zoom,
  status,
  onFullPreview,
  onZoomIn,
  onZoomOut,
  onFit,
}: PreviewPaneProps) => {
  const [pageCount, setPageCount] = useState(0)

  return (
    <section
      id="resume-preview"
      className="flex min-h-0 flex-col bg-neutral-100/70"
    >
      <div className="scrollbar-slim min-h-0 flex-1 overflow-auto p-3">
        <div className="mx-auto flex w-max flex-col gap-6">
          <PreviewPaneMeta compiled={pdf != null} onFullPreview={onFullPreview} />
          <ResumePdfView
            pdf={pdf}
            zoom={zoom}
            status={status}
            onPageCount={setPageCount}
          />
        </div>
      </div>
      <div className="flex h-14 shrink-0 items-center justify-center px-4">
        <PreviewZoomBar
          zoom={zoom}
          pageCount={pageCount}
          onZoomIn={onZoomIn}
          onZoomOut={onZoomOut}
          onFit={onFit}
        />
      </div>
    </section>
  )
}
