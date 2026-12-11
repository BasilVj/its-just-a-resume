"use client"

import { useEffect, useRef, useState } from "react"

import { compileTex, STARTER_TEX } from "@/lib/compile-tex"

import { type EditorMode } from "./EditorModeSwitch"
import { PreviewHeader } from "./PreviewHeader"
import { PreviewPane } from "./PreviewPane"
import { ResumeFullscreen } from "./ResumeFullscreen"
import { TexEditorPane } from "./TexEditorPane"

const MIN_ZOOM = 60
const MAX_ZOOM = 150

const nextZoom = (current: number, delta: number) =>
  Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, current + delta))

export const PreviewWorkspace = () => {
  const [source, setSource] = useState(STARTER_TEX)
  const [pdf, setPdf] = useState<Uint8Array | null>(null)
  const [status, setStatus] = useState("Ready to compile")
  const [compiling, setCompiling] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [zoom, setZoom] = useState(100)
  const [wrap, setWrap] = useState(true)
  const [mode, setMode] = useState<EditorMode>("tex")
  const compilingRef = useRef(false)

  const compile = async () => {
    if (compilingRef.current) return
    compilingRef.current = true
    setCompiling(true)
    setStatus("Compiling…")
    const result = await compileTex(source)
    if (result.ok) {
      setPdf(result.pdf)
      setStatus("Compiled")
    } else {
      setStatus(result.message)
    }
    compilingRef.current = false
    setCompiling(false)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
      event.preventDefault()
      void compile()
    }
    if (event.key === "Escape") setFullscreen(false)
  }

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onKeyDown])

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
            onChange={setSource}
            onToggleWrap={() => setWrap((current) => !current)}
            onCompile={() => void compile()}
          />
        ) : (
          <section
            aria-label="Guided form"
            className="min-h-0 border-b border-neutral-200/80 bg-white lg:border-r lg:border-b-0"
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
