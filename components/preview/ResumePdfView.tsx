"use client"

import { useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist"

const WORKER_SRC = "/pdfjs/pdf.worker.min.mjs"

type ResumePdfViewProps = {
  pdf: Uint8Array | null
  zoom: number
  status: string
  onPageCount?: (pageCount: number) => void
}

export const ResumePdfView = ({
  pdf,
  zoom,
  status,
  onPageCount,
}: ResumePdfViewProps) => {
  const docRef = useRef<PDFDocumentProxy | null>(null)
  const canvasRefs = useRef<Array<HTMLCanvasElement | null>>([])
  const [pageCount, setPageCount] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!pdf) {
      docRef.current = null
      setPageCount(0)
      setError(null)
      return
    }

    let cancelled = false
    let loadingTask: { destroy: () => Promise<void> } | null = null

    ;(async () => {
      const pdfjs = await import("pdfjs-dist")
      if (cancelled) return
      pdfjs.GlobalWorkerOptions.workerSrc = WORKER_SRC
      const task = pdfjs.getDocument({ data: pdf.slice() })
      loadingTask = task
      const doc = await task.promise
      if (cancelled) {
        await doc.destroy()
        return
      }
      docRef.current = doc
      setError(null)
      setPageCount(doc.numPages)
    })().catch((cause: unknown) => {
      if (cancelled) return
      setPageCount(0)
      setError(cause instanceof Error ? cause.message : "Could not render PDF")
    })

    return () => {
      cancelled = true
      docRef.current = null
      setPageCount(0)
      void loadingTask?.destroy()
    }
  }, [pdf])

  useEffect(() => {
    onPageCount?.(pageCount)
  }, [onPageCount, pageCount])

  useEffect(() => {
    const doc = docRef.current
    if (!doc || pageCount === 0) return

    let cancelled = false
    const renders: RenderTask[] = []

    ;(async () => {
      const ratio = window.devicePixelRatio || 1
      for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
        const canvas = canvasRefs.current[pageNumber - 1]
        if (!canvas || cancelled) return
        const page = await doc.getPage(pageNumber)
        if (cancelled) return
        const viewport = page.getViewport({ scale: zoom / 100 })
        canvas.width = Math.floor(viewport.width * ratio)
        canvas.height = Math.floor(viewport.height * ratio)
        canvas.style.width = `${viewport.width}px`
        canvas.style.height = `${viewport.height}px`
        const renderTask = page.render({
          canvas,
          viewport,
          transform: ratio === 1 ? undefined : [ratio, 0, 0, ratio, 0, 0],
        })
        renders.push(renderTask)
        await renderTask.promise
      }
    })().catch((cause: unknown) => {
      if (cancelled) return
      if (
        cause instanceof Error &&
        (cause.name === "RenderingCancelledException" ||
          cause.message.toLowerCase().includes("cancel"))
      ) {
        return
      }
      const message = cause instanceof Error ? cause.message : "Could not render PDF"
      setError(message)
    })

    return () => {
      cancelled = true
      for (const render of renders) render.cancel()
    }
  }, [pageCount, zoom])

  if (!pdf || pageCount === 0) {
    return (
      <div className="flex aspect-[8.5/11] w-[560px] max-w-full items-center justify-center bg-white px-6 text-center shadow-paper">
        <p className="font-mono text-xs text-neutral-400">
          {error ?? (pdf ? "Rendering…" : status)}
        </p>
      </div>
    )
  }

  return (
    <div className="flex w-max flex-col items-center gap-4">
      {error ? (
        <p className="font-mono text-xs text-rose-600">{error}</p>
      ) : null}
      {Array.from({ length: pageCount }, (_, index) => (
        <canvas
          key={index}
          ref={(node) => {
            canvasRefs.current[index] = node
          }}
          className="bg-white shadow-paper"
        />
      ))}
    </div>
  )
}
