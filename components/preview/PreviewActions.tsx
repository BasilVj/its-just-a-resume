"use client"

import { Copy, Download, Eye, MoreVertical, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { downloadPdf } from "@/lib/download-pdf"

type PreviewActionsProps = {
  source: string
  pdf: Uint8Array | null
  onViewResume: () => void
}

export const PreviewActions = ({
  source,
  pdf,
  onViewResume,
}: PreviewActionsProps) => {
  const copySource = () => {
    void navigator.clipboard.writeText(source)
  }

  return (
    <div className="ml-auto flex shrink-0 items-center gap-2">
      <span className="hidden items-center gap-1.5 pr-1 font-mono text-[11px] text-neutral-400 xl:flex">
        <span className="size-1.5 rounded-full bg-emerald-500" />
        Local draft
      </span>
      <Button
        type="button"
        variant="outline"
        onClick={onViewResume}
        className="h-8 gap-1.5 rounded-md border-neutral-200/80 bg-white px-2.5 text-xs font-medium text-[#0c0d0e] shadow-subtle hover:bg-neutral-50 sm:px-3"
      >
        <Eye className="size-4" />
        <span className="hidden md:inline">View Resume</span>
      </Button>
      <Button
        type="button"
        disabled={pdf == null}
        onClick={() => {
          if (pdf) downloadPdf(pdf)
        }}
        className="h-8 gap-1.5 rounded-md bg-[#0c0d0e] px-3 text-xs font-medium text-white hover:bg-[#27272a] disabled:bg-[#0c0d0e] disabled:text-white disabled:opacity-100"
      >
        <Download className="size-4 text-brand" />
        Export
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="More options"
          className="flex size-8 items-center justify-center rounded-md bg-neutral-50 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-[#0c0d0e]"
        >
          <MoreVertical className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-48 rounded-xl border border-neutral-200/80 p-1 shadow-card ring-0"
        >
          <DropdownMenuItem className="gap-2 rounded-md px-3 py-2 text-xs">
            <Copy className="size-4 text-neutral-400" />
            Duplicate version
          </DropdownMenuItem>
          <DropdownMenuItem
            className="gap-2 rounded-md px-3 py-2 text-xs"
            onClick={copySource}
          >
            <Copy className="size-4 text-neutral-400" />
            Copy raw LaTeX
          </DropdownMenuItem>
          <DropdownMenuSeparator className="my-1 bg-neutral-100" />
          <DropdownMenuItem
            variant="destructive"
            className="gap-2 rounded-md px-3 py-2 text-xs"
          >
            <Trash2 className="size-4" />
            Delete resume
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
