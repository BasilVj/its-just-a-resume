"use client"

import { CloudUpload, X } from "lucide-react"
import { useRouter } from "next/navigation"
import { useRef, useState, type ChangeEvent } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { newResume, saveResume } from "@/lib/resumeLibrary/storage"

type ImportResumeDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const isTexFile = (name: string) => name.toLowerCase().endsWith(".tex")

export const ImportResumeDialog = ({
  open,
  onOpenChange,
}: ImportResumeDialogProps) => {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [reading, setReading] = useState(false)

  const openPicker = () => {
    inputRef.current?.click()
  }

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0]
    if (!next || !isTexFile(next.name)) {
      event.target.value = ""
      setFile(null)
      return
    }
    setFile(next)
  }

  const openInEditor = async () => {
    if (!file || reading) return
    setReading(true)
    const text = await file.text()
    const resume = newResume("latex", { tex: text })
    saveResume(resume)
    setFile(null)
    setReading(false)
    if (inputRef.current) inputRef.current.value = ""
    onOpenChange(false)
    router.push(`/resume/latex?id=${resume.id}`)
  }

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setFile(null)
      setReading(false)
      if (inputRef.current) inputRef.current.value = ""
    }
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-neutral-950/40 backdrop-blur-sm"
        className="flex w-full max-w-lg flex-col gap-0 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-0 text-foreground shadow-card-hover ring-0 duration-150 sm:max-w-lg"
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">
          <DialogTitle className="text-base font-bold text-foreground">
            Import your LaTeX resume
          </DialogTitle>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close modal"
                className="size-8 rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              />
            }
          >
            <X size={20} />
          </DialogClose>
        </div>
        <div className="flex flex-col gap-4 p-6">
          <input
            ref={inputRef}
            type="file"
            accept=".tex,text/x-tex"
            className="sr-only"
            onChange={onFileChange}
          />
          <button
            type="button"
            onClick={openPicker}
            className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50/50 p-8 text-center transition-colors hover:border-emerald-500"
          >
            <CloudUpload
              size={36}
              className="mb-2 text-neutral-400 transition-colors group-hover:text-emerald-600"
            />
            <span className="text-sm font-semibold text-foreground">
              Choose a .tex file
            </span>
            <span className="mt-0.5 text-xs text-neutral-500">
              {file?.name ?? "Plain UTF-8 .tex files"}
            </span>
          </button>
          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-xs text-neutral-500">
              1 of 5 imports used on free plan
            </span>
            <Button
              type="button"
              disabled={!file || reading}
              onClick={() => void openInEditor()}
              className="h-auto rounded-xl bg-foreground px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              {reading ? "Opening…" : "Open in editor"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
