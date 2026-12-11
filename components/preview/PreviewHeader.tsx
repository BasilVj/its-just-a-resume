"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Pencil } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

import { EditorModeSwitch, type EditorMode } from "./EditorModeSwitch"
import { PreviewActions } from "./PreviewActions"

type PreviewHeaderProps = {
  source: string
  pdf: Uint8Array | null
  mode: EditorMode
  onModeChange: (mode: EditorMode) => void
  onViewResume: () => void
}

export const PreviewHeader = ({
  source,
  pdf,
  mode,
  onModeChange,
  onViewResume,
}: PreviewHeaderProps) => {
  const router = useRouter()

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-2.5 border-b border-neutral-200/80 bg-white px-3 py-2.5 shadow-subtle sm:gap-3 sm:px-6 sm:py-3">
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/")}
          className="h-8 shrink-0 gap-1.5 rounded-md px-2 text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-[#0c0d0e]"
        >
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">Exit</span>
        </Button>
        <Separator
          orientation="vertical"
          className="hidden h-4 bg-neutral-200 sm:block"
        />
        <div className="group flex min-w-0 items-center gap-2">
          <h1 className="max-w-37.5 truncate text-[15px] font-semibold tracking-tight text-[#0c0d0e] sm:max-w-xs sm:text-[18px]">
            Untitled resume
          </h1>
          <Pencil className="size-3.5 shrink-0 text-neutral-400 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <EditorModeSwitch mode={mode} onModeChange={onModeChange} />
      </div>
      <PreviewActions source={source} pdf={pdf} onViewResume={onViewResume} />
    </header>
  )
}
