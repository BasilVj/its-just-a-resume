"use client"

import { ResumePdfView } from "@/components/preview/ResumePdfView"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"

type PdfDraftDialogProps = {
  open: boolean
  pdf: Uint8Array | null
  status: string
  onOpenChange: (open: boolean) => void
}

export const PdfDraftDialog = ({
  open,
  pdf,
  status,
  onOpenChange,
}: PdfDraftDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-neutral-950/40 backdrop-blur-sm"
        className="flex h-[min(85vh,760px)] w-full max-w-3xl flex-col gap-0 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 p-0 text-foreground shadow-card-hover ring-0 sm:max-w-3xl"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-4">
          <DialogTitle className="text-base font-semibold text-foreground">
            PDF draft
          </DialogTitle>
          <DialogClose
            render={
              <Button
                variant="outline"
                className="h-8 rounded-lg px-3 text-xs font-semibold"
              />
            }
          >
            Close
          </DialogClose>
        </div>
        <div className="scrollbar-slim min-h-0 flex-1 overflow-auto p-4">
          <div className="mx-auto flex w-max flex-col">
            <ResumePdfView pdf={pdf} zoom={100} status={status} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
