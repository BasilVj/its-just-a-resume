"use client"

import { useRef, type ChangeEvent } from "react"
import { FolderOpen, Pencil, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"

const isTexFile = (name: string) => name.toLowerCase().endsWith(".tex")

type LatexDocumentBarProps = {
  title: string
  slotsLeft: number
  onTitleChange: (title: string) => void
  onImport: (source: string) => void
}

export const LatexDocumentBar = ({
  title,
  slotsLeft,
  onTitleChange,
  onImport,
}: LatexDocumentBarProps) => {
  const fileRef = useRef<HTMLInputElement>(null)

  const openPicker = () => {
    fileRef.current?.click()
  }

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file || !isTexFile(file.name)) return
    onImport(await file.text())
  }

  return (
    <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-3 border border-neutral-200 bg-white px-3 py-2">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <button
          type="button"
          aria-label="Clear resume title"
          onClick={() => onTitleChange("")}
          className="shrink-0 text-brand"
        >
          <Pencil className="size-3.5" />
        </button>
        <input
          value={title}
          aria-label="Resume title"
          placeholder="name here"
          onChange={(event) => onTitleChange(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#0c0d0e] outline-none placeholder:font-normal placeholder:text-neutral-400"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileRef}
          type="file"
          accept=".tex,text/x-tex"
          className="sr-only"
          onChange={(event) => void onFile(event)}
        />
        <Button
          type="button"
          variant="outline"
          onClick={openPicker}
          className="h-8 gap-1.5 border-neutral-200 bg-white px-3 text-xs font-semibold shadow-2xs"
        >
          <Upload className="size-3.5" />
          Import .tex
        </Button>
        <span className="border border-neutral-200 bg-neutral-50 px-2 py-1 font-mono text-[11px] text-neutral-500">
          {slotsLeft} {slotsLeft === 1 ? "slot" : "slots"} left
        </span>
        <Button
          type="button"
          variant="outline"
          onClick={openPicker}
          className="h-8 gap-1.5 border-neutral-200 bg-white px-3 text-xs font-semibold shadow-2xs"
        >
          <FolderOpen className="size-3.5" />
          Browse
        </Button>
      </div>
    </div>
  )
}
