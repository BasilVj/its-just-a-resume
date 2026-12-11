"use client"

import { useState } from "react"

import { EditorStatusBar } from "./EditorStatusBar"
import { EditorSurface } from "./EditorSurface"
import { EditorToolbar } from "./EditorToolbar"

type TexEditorPaneProps = {
  source: string
  wrap: boolean
  status: string
  compiling: boolean
  onChange: (value: string) => void
  onToggleWrap: () => void
  onCompile: () => void
}

export const TexEditorPane = ({
  source,
  wrap,
  status,
  compiling,
  onChange,
  onToggleWrap,
  onCompile,
}: TexEditorPaneProps) => {
  const [caret, setCaret] = useState({ line: 1, column: 1 })
  const lineCount = source === "" ? 1 : source.split("\n").length

  return (
    <section className="flex min-h-0 flex-col border-b border-neutral-200/80 bg-white lg:border-r lg:border-b-0">
      <EditorToolbar
        lineCount={lineCount}
        line={caret.line}
        column={caret.column}
        wrap={wrap}
        onToggleWrap={onToggleWrap}
      />
      <EditorSurface
        source={source}
        wrap={wrap}
        onChange={onChange}
        onCaret={(line, column) => setCaret({ line, column })}
      />
      <EditorStatusBar
        status={status}
        compiling={compiling}
        onCompile={onCompile}
      />
    </section>
  )
}
