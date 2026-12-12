"use client"

import { useRef } from "react"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "cn"

type EditorSurfaceProps = {
  source: string
  wrap: boolean
  tone?: "light" | "dark"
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
  tone = "light",
  onChange,
  onCaret,
}: EditorSurfaceProps) => {
  const gutterRef = useRef<HTMLDivElement>(null)
  const lines = source.split("\n")
  const dark = tone === "dark"

  const publishCaret = (element: HTMLTextAreaElement) => {
    const next = caretFrom(element.value, element.selectionStart ?? 0)
    onCaret(next.line, next.column)
  }

  return (
    <div
      className={cn(
        "flex h-full min-h-0 flex-1 overflow-hidden font-mono text-[12px] leading-5.5",
        dark ? "bg-[#1e1e1e]" : "bg-white"
      )}
    >
      <div
        ref={gutterRef}
        aria-hidden
        className={cn(
          "h-full min-h-0 w-12 shrink-0 overflow-hidden border-r py-3 text-right font-mono text-[11px] leading-5.5 select-none",
          dark
            ? "border-white/10 bg-[#1a1b1e] text-neutral-500"
            : "border-neutral-200/60 bg-neutral-50/60 text-neutral-400"
        )}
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
          "scrollbar-slim h-full min-h-0 flex-1 resize-none overflow-auto rounded-none border-0 px-3 py-3 font-mono text-[12px] leading-5.5 shadow-none field-sizing-fixed! focus-visible:ring-0 sm:px-4",
          dark
            ? "bg-[#1e1e1e] text-neutral-100 caret-neutral-100"
            : "bg-white text-[#0c0d0e]",
          wrap ? "whitespace-pre-wrap" : "whitespace-pre"
        )}
      />
    </div>
  )
}
