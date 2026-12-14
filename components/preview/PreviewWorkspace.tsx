"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"

import { useTexCompile } from "@/hooks/useTexCompile"
import { STARTER_TEX } from "@/lib/compileTex"
import { createEmptyDraft } from "@/lib/guidedResume/draft"
import { buildResumeTex } from "@/lib/latex/buildResumeTex"
import { parseResumeTex } from "@/lib/latex/parseResumeTex"
import { texForResume } from "@/lib/resumeLibrary/present"
import { loadResume, saveResume } from "@/lib/resumeLibrary/storage"
import type { GuidedDraft } from "@/types/guidedResume"

import { type EditorMode } from "./EditorModeSwitch"
import { GuidedFormPane } from "./GuidedFormPane"
import { PreviewHeader } from "./PreviewHeader"
import { PreviewPane } from "./PreviewPane"
import { ResumeFullscreen } from "./ResumeFullscreen"
import { TexEditorPane } from "./TexEditorPane"

const MIN_ZOOM = 60
const MAX_ZOOM = 150
const FORM_UNCHANGED = "Compiled. Guided form was not updated"

const nextZoom = (current: number, delta: number) =>
  Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, current + delta))

const sameJson = (left: unknown, right: unknown) => {
  return JSON.stringify(left) === JSON.stringify(right)
}

const saveTex = (id: string, tex: string) => {
  const saved = loadResume(id)
  if (!saved || saved.tex === tex) return
  saveResume({ ...saved, tex, updatedAt: Date.now() })
}

const saveDraft = (id: string, draft: GuidedDraft) => {
  const saved = loadResume(id)
  if (!saved || (saved.draft && sameJson(saved.draft, draft))) return
  saveResume({ ...saved, draft, updatedAt: Date.now() })
}

const saveResumeState = (id: string, tex: string, draft: GuidedDraft) => {
  const saved = loadResume(id)
  if (!saved) return
  if (saved.tex === tex && saved.draft && sameJson(saved.draft, draft)) return
  saveResume({ ...saved, tex, draft, updatedAt: Date.now() })
}

const draftFromResume = (tex: string, draft: GuidedDraft | null) => {
  if (draft) return draft
  const parsed = parseResumeTex(tex)
  return parsed.ok ? parsed.draft : createEmptyDraft()
}

export const PreviewWorkspace = () => {
  const searchParams = useSearchParams()
  const resumeId = searchParams.get("id")
  const [source, setSource] = useState(STARTER_TEX)
  const [draft, setDraftState] = useState<GuidedDraft>(createEmptyDraft)
  const [fullscreen, setFullscreen] = useState(false)
  const [zoom, setZoom] = useState(100)
  const [wrap, setWrap] = useState(true)
  const [mode, setMode] = useState<EditorMode>("tex")
  const texTimer = useRef(0)
  const draftTimer = useRef(0)
  const pendingTex = useRef<{ id: string; tex: string } | null>(null)
  const pendingDraft = useRef<{ id: string; draft: GuidedDraft } | null>(null)
  const sourceRef = useRef(source)
  const draftRef = useRef(draft)
  const modeRef = useRef(mode)
  const resumeIdRef = useRef(resumeId)
  sourceRef.current = source
  draftRef.current = draft
  modeRef.current = mode
  resumeIdRef.current = resumeId
  const { pdf, status, compiling, compile, setStatus } = useTexCompile()

  const cancelPending = () => {
    window.clearTimeout(texTimer.current)
    window.clearTimeout(draftTimer.current)
    pendingTex.current = null
    pendingDraft.current = null
  }

  const compileFromTex = useCallback(async () => {
    const current = sourceRef.current
    const id = resumeIdRef.current
    if (id && pendingTex.current?.tex === current) {
      window.clearTimeout(texTimer.current)
      pendingTex.current = null
      saveTex(id, current)
    }
    const result = await compile(current)
    if (!result?.ok) return
    const parsed = parseResumeTex(current, {
      step: draftRef.current.step,
      prevStep: draftRef.current.prevStep,
    })
    if (!parsed.ok) {
      setStatus(FORM_UNCHANGED)
      return
    }
    draftRef.current = parsed.draft
    setDraftState(parsed.draft)
    if (!id) return
    window.clearTimeout(draftTimer.current)
    pendingDraft.current = null
    saveDraft(id, parsed.draft)
  }, [compile, setStatus])

  const compileFromForm = useCallback(async () => {
    const nextTex = buildResumeTex(draftRef.current)
    const id = resumeIdRef.current
    sourceRef.current = nextTex
    setSource(nextTex)
    cancelPending()
    if (id) saveResumeState(id, nextTex, draftRef.current)
    await compile(nextTex)
  }, [compile])

  const compileFromTexRef = useRef(compileFromTex)
  const compileFromFormRef = useRef(compileFromForm)
  compileFromTexRef.current = compileFromTex
  compileFromFormRef.current = compileFromForm

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault()
        if (modeRef.current === "form") void compileFromFormRef.current()
        else void compileFromTexRef.current()
      }
      if (event.key === "Escape") setFullscreen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    return () => {
      window.clearTimeout(texTimer.current)
      window.clearTimeout(draftTimer.current)
      const texJob = pendingTex.current
      const draftJob = pendingDraft.current
      pendingTex.current = null
      pendingDraft.current = null
      if (texJob) saveTex(texJob.id, texJob.tex)
      if (draftJob) saveDraft(draftJob.id, draftJob.draft)
    }
  }, [])

  useEffect(() => {
    if (!resumeId) return
    window.clearTimeout(texTimer.current)
    window.clearTimeout(draftTimer.current)
    const texJob = pendingTex.current
    const draftJob = pendingDraft.current
    pendingTex.current = null
    pendingDraft.current = null
    if (texJob) saveTex(texJob.id, texJob.tex)
    if (draftJob) saveDraft(draftJob.id, draftJob.draft)

    const saved = loadResume(resumeId)
    if (!saved) return
    const savedTex = texForResume(saved)
    const nextDraft = draftFromResume(savedTex, saved.draft)
    sourceRef.current = savedTex
    draftRef.current = nextDraft
    setSource(savedTex)
    setDraftState(nextDraft)
    void compile(savedTex)
  }, [compile, resumeId])

  const onSourceChange = (next: string) => {
    sourceRef.current = next
    setSource(next)
    if (!resumeId) return
    pendingTex.current = { id: resumeId, tex: next }
    window.clearTimeout(texTimer.current)
    texTimer.current = window.setTimeout(() => {
      const job = pendingTex.current
      pendingTex.current = null
      if (job) saveTex(job.id, job.tex)
    }, 400)
  }

  const setDraft = useCallback(
    (action: GuidedDraft | ((current: GuidedDraft) => GuidedDraft)) => {
      const next = typeof action === "function" ? action(draftRef.current) : action
      draftRef.current = next
      setDraftState(next)
      const id = resumeIdRef.current
      if (!id) return
      pendingDraft.current = { id, draft: next }
      window.clearTimeout(draftTimer.current)
      draftTimer.current = window.setTimeout(() => {
        const job = pendingDraft.current
        pendingDraft.current = null
        if (job) saveDraft(job.id, job.draft)
      }, 400)
    },
    []
  )

  const changeZoom = (delta: number) => {
    setZoom((current) => nextZoom(current, delta))
  }

  return (
    <div className="flex h-[calc(100svh-3.5rem)] min-h-0 flex-col bg-neutral-50/70 lg:h-svh">
      <PreviewHeader
        source={source}
        pdf={pdf}
        mode={mode}
        onModeChange={setMode}
        onViewResume={() => setFullscreen(true)}
      />
      <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
        {mode === "tex" ? (
          <TexEditorPane
            source={source}
            wrap={wrap}
            status={status}
            compiling={compiling}
            onChange={onSourceChange}
            onToggleWrap={() => setWrap((current) => !current)}
            onCompile={() => void compileFromTex()}
          />
        ) : (
          <GuidedFormPane
            draft={draft}
            setDraft={setDraft}
            status={status}
            compiling={compiling}
            onCompile={() => void compileFromForm()}
          />
        )}
        <PreviewPane
          pdf={pdf}
          zoom={zoom}
          status={status}
          onFullPreview={() => setFullscreen(true)}
          onZoomIn={() => changeZoom(10)}
          onZoomOut={() => changeZoom(-10)}
          onFit={() => setZoom(100)}
        />
      </div>
      {fullscreen ? (
        <ResumeFullscreen
          pdf={pdf}
          zoom={zoom}
          status={status}
          onClose={() => setFullscreen(false)}
          onZoomIn={() => changeZoom(10)}
          onZoomOut={() => changeZoom(-10)}
          onFit={() => setZoom(100)}
        />
      ) : null}
    </div>
  )
}
