"use client"

import { Button } from "@/components/ui/button"

type EditorStatusBarProps = {
  status: string
  compiling: boolean
  onCompile: () => void
}

export const EditorStatusBar = ({
  status,
  compiling,
  onCompile,
}: EditorStatusBarProps) => {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 border-t border-neutral-200/80 bg-neutral-50/70 px-4 py-3 text-xs sm:px-5">
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate font-mono text-[11px] text-neutral-500">
          {status}
        </span>
        <Button
          type="button"
          size="sm"
          disabled={compiling}
          onClick={onCompile}
          className="h-7 bg-[#0c0d0e] px-2.5 text-[11px] text-white hover:bg-[#27272a]"
        >
          {compiling ? "Compiling…" : "Compile"}
        </Button>
      </div>
    </div>
  )
}
