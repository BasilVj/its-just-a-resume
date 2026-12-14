"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { useTexCompile } from "@/hooks/useTexCompile"
import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import { createEmptyDraft } from "@/lib/guidedResume/draft"
import { buildResumeTex } from "@/lib/latex/buildResumeTex"
import { loadResume, newResume, saveResume } from "@/lib/resumeLibrary/storage"
import { getVaultUsage } from "@/util/vault"

import { LatexDocumentBar } from "./LatexDocumentBar"
import { LatexFlowFooter } from "./LatexFlowFooter"
import { LatexFlowHeader } from "./LatexFlowHeader"
import { LatexSourceEditor } from "./LatexSourceEditor"
import { PdfDraftDialog } from "./PdfDraftDialog"

const starterTex = buildResumeTex(createEmptyDraft())

export const LatexFlow = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const resumeId = searchParams.get("id")
  const [ready, setReady] = useState(false)
  const creating = useRef(false)
  const loadedId = useRef<string | null>(null)
  const [title, setTitle] = useState("")
  const [source, setSource] = useState(starterTex)
  const [previewOpen, setPreviewOpen] = useState(false)
  const { pdf, status, compiling, compile, setStatus } = useTexCompile({
    clearOnError: true,
    initialStatus: "Ready to Compile",
    successStatus: "Ready to Compile",
  })
  const slotsLeft = Math.max(0, getVaultUsage(useListedResumeCount()).remaining)

  useEffect(() => {
    if (!resumeId || loadResume(resumeId)?.kind !== "latex") {
      if (creating.current) return
      creating.current = true
      const resume = newResume("latex")
      saveResume(resume)
      router.replace(`/resume/latex?id=${resume.id}`)
      return
    }
    if (loadedId.current === resumeId) return
    loadedId.current = resumeId
    const saved = loadResume(resumeId)
    if (!saved) return
    setTitle(saved.title)
    if (saved.tex) setSource(saved.tex)
    setReady(true)
  }, [resumeId, router])

  useEffect(() => {
    if (!ready || !resumeId) return
    const timer = window.setTimeout(() => {
      const saved = loadResume(resumeId)
      if (!saved || saved.kind !== "latex") return
      if (saved.title === title && saved.tex === source) return
      saveResume({ ...saved, title, tex: source, updatedAt: Date.now() })
    }, 400)
    return () => window.clearTimeout(timer)
  }, [ready, resumeId, title, source])

  const previewDraft = async () => {
    const result = await compile(source)
    if (result?.ok) setPreviewOpen(true)
  }

  const launch = () => {
    if (!resumeId) return
    const saved = loadResume(resumeId)
    if (!saved) return
    saveResume({
      ...saved,
      title,
      tex: source,
      status: "completed",
      updatedAt: Date.now(),
    })
    router.push(`/preview?id=${resumeId}`)
  }

  const switchToForm = () => {
    if (resumeId) {
      const saved = loadResume(resumeId)
      if (saved) {
        saveResume({ ...saved, title, tex: source, updatedAt: Date.now() })
      }
    }
    const resume = newResume("form")
    saveResume(resume)
    router.push(`/resume/form?id=${resume.id}`)
  }

  const importSource = (imported: string) => {
    setSource(imported)
    setStatus("Ready to Compile")
  }

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-[#f7f7f5] text-foreground">
      <div className="mx-auto flex h-full w-full max-w-6xl min-h-0 flex-col px-4 py-5 sm:px-8 sm:py-6">
        <LatexFlowHeader
          onExit={() => {
            if (resumeId) {
              const saved = loadResume(resumeId)
              if (saved) {
                saveResume({
                  ...saved,
                  title,
                  tex: source,
                  updatedAt: Date.now(),
                })
              }
            }
            router.push("/")
          }}
        />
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
