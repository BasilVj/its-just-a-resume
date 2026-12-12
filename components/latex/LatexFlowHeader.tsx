"use client"

import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"

type LatexFlowHeaderProps = {
  onExit: () => void
}

export const LatexFlowHeader = ({ onExit }: LatexFlowHeaderProps) => {
  return (
    <>
      <Button
        type="button"
        variant="ghost"
        onClick={onExit}
        className="h-auto w-fit gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900"
      >
        <ArrowLeft className="size-4 text-neutral-400" />
        Exit
      </Button>

      <div className="mt-4 max-w-2xl shrink-0">
        <h1 className="text-3xl font-semibold tracking-tight text-[#0c0d0e]">
          Create New Resume
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-500">
          Direct LaTeX stream compilation. Bypasses WYSIWYG abstractions for
          full typographic fidelity, micro-kerning, and structural ATS parser
          adherence.
        </p>
      </div>
    </>
  )
}
