"use client"

import { useState } from "react"

import { EditorSurface } from "@/components/preview/EditorSurface"
import { Kbd } from "@/components/ui/kbd"
import { texFileName } from "@/util/texFileName"

type LatexSourceEditorProps = {
  title: string
  source: string
  status: string
  compiling: boolean
  onChange: (source: string) => void
  onCompile: () => void
}

export const LatexSourceEditor = ({
  title,
  source,
  status,
  compiling,
  onChange,
  onCompile,
}: LatexSourceEditorProps) => {
  const [caret, setCaret] = useState({ line: 1, column: 1 })

  return (
    <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden border border-neutral-800 bg-[#1e1e1e] shadow-card">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#2a2b2e] px-3 py-2">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex shrink-0 items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="truncate font-mono text-xs text-neutral-300">
            {texFileName(title)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="rounded-md px-2 py-1 font-mono text-[11px] text-neutral-300"
          >
            Macros
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-neutral-300"
          >
            Format
            <Kbd className="h-auto min-w-0 rounded border border-white/10 bg-white/5 px-1 py-0 font-mono text-[10px] text-neutral-400">
              ⌘K
            </Kbd>
          </button>
          <button
            type="button"
            disabled={compiling}
            onClick={onCompile}
            className="rounded-md px-2 py-1 font-mono text-[11px] text-emerald-400 hover:text-emerald-300 disabled:opacity-50"
          >
            Pre-compile
          </button>
        </div>
      </div>
      <EditorSurface
        source={source}
        wrap
        tone="dark"
        onChange={onChange}
        onCaret={(line, column) => setCaret({ line, column })}
      />
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#1a1b1e] px-3 py-1.5 font-mono text-[10px] text-neutral-400">
        <span className="flex min-w-0 items-center gap-2">
          <span className="size-1.5 shrink-0 rounded-full bg-emerald-400" />
          <span className="truncate">{compiling ? "Compiling…" : status}</span>
        </span>
        <span className="flex items-center gap-3">
          <span>
            Ln {caret.line}, Col {caret.column}
          </span>
          <span>UTF-8 / UNIX (LF)</span>
        </span>
      </div>
    </div>
  )
}
