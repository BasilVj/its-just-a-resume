"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { useTexCompile } from "@/hooks/use-tex-compile"
import { createEmptyDraft } from "@/lib/guided-resume/draft"
import {
  commitTexToPreview,
  resetActiveDraft,
  takeImportedTex,
} from "@/lib/guided-resume/storage"
import { buildResumeTex } from "@/lib/latex/build-resume-tex"
import { getVaultUsage } from "@/util/vault"

import { LatexDocumentBar } from "./LatexDocumentBar"
import { LatexFlowFooter } from "./LatexFlowFooter"
import { LatexFlowHeader } from "./LatexFlowHeader"
import { LatexSourceEditor } from "./LatexSourceEditor"
import { PdfDraftDialog } from "./PdfDraftDialog"

const starterTex = buildResumeTex(createEmptyDraft())

export const LatexFlow = () => {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [source, setSource] = useState(starterTex)
  const [previewOpen, setPreviewOpen] = useState(false)
  const { pdf, status, compiling, compile, setStatus } = useTexCompile({
    clearOnError: true,
    initialStatus: "Ready to Compile",
    successStatus: "Ready to Compile",
  })
  const slotsLeft = Math.max(0, getVaultUsage().remaining)

  useEffect(() => {
    const imported = takeImportedTex()
    if (imported != null) setSource(imported)
  }, [])

  const previewDraft = async () => {
    const result = await compile(source)
    if (result?.ok) setPreviewOpen(true)
  }

  const launch = () => {
    commitTexToPreview(source)
    router.push("/preview")
  }

  const switchToForm = () => {
    resetActiveDraft()
    router.push("/resume/form")
  }

  const importSource = (imported: string) => {
    setSource(imported)
    setStatus("Ready to Compile")
  }

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-[#f7f7f5] text-foreground">
      <div className="mx-auto flex h-full w-full max-w-6xl min-h-0 flex-col px-4 py-5 sm:px-8 sm:py-6">
        <LatexFlowHeader onExit={() => router.push("/")} />
        <LatexDocumentBar
          title={title}
          slotsLeft={slotsLeft}
          onTitleChange={setTitle}
          onImport={importSource}
        />
        <LatexSourceEditor
          title={title}
          source={source}
          status={status}
          compiling={compiling}
          onChange={setSource}
          onCompile={() => void compile(source)}
        />
        <LatexFlowFooter
          compiling={compiling}
          onSwitchToForm={switchToForm}
          onPreview={() => void previewDraft()}
          onLaunch={launch}
        />
      </div>
      <PdfDraftDialog
        open={previewOpen}
        pdf={pdf}
        status={status}
        onOpenChange={setPreviewOpen}
      />
    </div>
  )
}
