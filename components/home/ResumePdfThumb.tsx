"use client"

import { ResumePdfView } from "@/components/preview/ResumePdfView"
import { useCompiledPdf } from "@/hooks/useTexCompile"

export const ResumePdfThumb = ({ source }: { source: string }) => {
  const { pdf, status } = useCompiledPdf(source)

  return (
    <div className="flex justify-center border-y border-neutral-100 bg-linear-to-b from-neutral-50/50 to-neutral-50/90 px-5 py-2">
      <div className="relative h-82.5 w-full max-w-71.25 overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-paper transition-transform select-none group-hover:scale-[1.01]">
        <ResumePdfView pdf={pdf} status={status} variant="thumb" />
      </div>
    </div>
  )
}
