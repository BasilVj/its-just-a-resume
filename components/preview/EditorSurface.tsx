"use client"

import { useRef } from "react"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "cn"

type EditorSurfaceProps = {
  source: string
  wrap: boolean
  onChange: (value: string) => void
  onCaret: (line: number, column: number) => void
}

const caretFrom = (value: string, offset: number) => {
  const clamped = Math.max(0, Math.min(offset, value.length))
  const before = value.slice(0, clamped)
  const line = before.split("\n").length
  const column = clamped - before.lastIndexOf("\n")
  return { line, column }
}

export const EditorSurface = ({
  source,
  wrap,
  onChange,
  onCaret,
}: EditorSurfaceProps) => {
  const gutterRef = useRef<HTMLDivElement>(null)
  const lines = source.split("\n")
  
  const publishCaret = (element: HTMLTextAreaElement) => {
    const next = caretFrom(element.value, element.selectionStart ?? 0)
    onCaret(next.line, next.column)
  }

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden bg-white font-mono text-[12px] leading-5.5">
      <div
        ref={gutterRef}
        aria-hidden
        className="w-12 shrink-0 overflow-hidden border-r border-neutral-200/60 bg-neutral-50/60 py-3 text-right font-mono text-[11px] text-neutral-400 select-none"
      >
        {lines.map((_, index) => (
          <div key={index} className="px-2">
            {String(index + 1).padStart(2, "0")}
          </div>
        ))}
      </div>
      <Textarea
        value={source}
        spellCheck={false}
        wrap={wrap ? "soft" : "off"}
        aria-label="Raw TeX source"
        onChange={(event) => {
          onChange(event.target.value)
          publishCaret(event.target)
        }}
        onClick={(event) => publishCaret(event.currentTarget)}
        onKeyUp={(event) => publishCaret(event.currentTarget)}
        onScroll={(event) => {
          if (gutterRef.current) {
            gutterRef.current.scrollTop = event.currentTarget.scrollTop
          }
        }}
        className={cn(
          "scrollbar-slim field-sizing-fixed h-full min-h-0 flex-1 resize-none rounded-none border-0 bg-white px-3 py-3 font-mono text-[12px] leading-5.5 text-[#0c0d0e] shadow-none focus-visible:ring-0 sm:px-4",
          wrap ? "whitespace-pre-wrap" : "whitespace-pre"
        )}
      />
    </div>
  )
}
