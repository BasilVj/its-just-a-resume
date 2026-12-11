"use client"

import { Braces, FileText, WrapText } from "lucide-react"

import { Button } from "@/components/ui/button"

type EditorToolbarProps = {
  lineCount: number
  line: number
  column: number
  wrap: boolean
  onToggleWrap: () => void
}

export const EditorToolbar = ({
  lineCount,
  line,
  column,
  wrap,
  onToggleWrap,
}: EditorToolbarProps) => {
  return (
    <div className="flex items-center justify-between gap-3 overflow-x-auto border-b border-neutral-200/80 bg-neutral-50/70 px-3 py-2 whitespace-nowrap sm:px-4">
      <div className="flex shrink-0 items-center gap-2">
        <div className="flex items-center gap-2 rounded-sm border border-neutral-200/80 bg-white px-2.5 py-1 text-xs font-semibold text-[#0c0d0e] shadow-subtle">
          <FileText className="size-3.5 text-brand" />
          resume.tex
          <span className="size-1.5 rounded-full bg-emerald-500" />
        </div>
        <div className="flex items-center gap-1.5 pl-1 font-mono text-[10px] text-neutral-500">
          <span className="rounded-xs bg-neutral-100 px-1.5 py-0.5 text-neutral-600">
            UTF-8
          </span>
          <span className="rounded-xs border border-emerald-200/60 bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
            pdfTeX
          </span>
          <span className="rounded-xs bg-neutral-100 px-1.5 py-0.5 text-neutral-600">
            {lineCount} {lineCount === 1 ? "line" : "lines"}
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="font-mono text-[11px] text-neutral-400">
          Ln {line}, Col {column}
        </span>
        <span className="h-3.5 w-px bg-neutral-200" />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-pressed={wrap}
          title="Toggle word wrap"
          onClick={onToggleWrap}
          className="text-neutral-400 hover:text-neutral-700"
        >
          <WrapText />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          title="Format document"
          className="text-neutral-400 hover:text-neutral-700"
        >
          <Braces />
        </Button>
      </div>
    </div>
  )
}
