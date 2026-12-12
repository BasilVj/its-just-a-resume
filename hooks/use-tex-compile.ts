"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { compileTex } from "@/lib/compile-tex"
import type { CompileTexResult } from "@/types/compiler"

type UseTexCompileOptions = {
  clearOnError?: boolean
  initialStatus?: string
  successStatus?: string
}

const pdfCache = new Map<string, Uint8Array>()
const inflight = new Map<string, Promise<CompileTexResult>>()

let compileQueue: Promise<void> = Promise.resolve()

const enqueueCompile = (source: string) => {
  const job = compileQueue.then(() => compileTex(source))
  compileQueue = job.then(
    () => undefined,
    () => undefined
  )
  return job
}

const compileSource = (source: string) => {
  const cached = pdfCache.get(source)
  if (cached) {
    return Promise.resolve<CompileTexResult>({
      ok: true,
      pdf: cached,
      log: "",
    })
  }

  const pending = inflight.get(source)
  if (pending) return pending

  const job = enqueueCompile(source).then((result) => {
    if (result.ok) pdfCache.set(source, result.pdf)
    return result
  })
  job.finally(() => {
    inflight.delete(source)
  })
  inflight.set(source, job)
  return job
}

export const useTexCompile = ({
  clearOnError = false,
  initialStatus = "Ready to compile",
  successStatus = "Compiled",
}: UseTexCompileOptions = {}) => {
  const compilingRef = useRef(false)
  const [pdf, setPdf] = useState<Uint8Array | null>(null)
  const [status, setStatus] = useState(initialStatus)
  const [compiling, setCompiling] = useState(false)

  const compile = useCallback(
    async (source: string) => {
      if (compilingRef.current) return null
      compilingRef.current = true
      setCompiling(true)
      setStatus("Compiling…")
      const result = await compileSource(source)
      if (result.ok) {
        setPdf(result.pdf)
        setStatus(successStatus)
      } else {
        if (clearOnError) setPdf(null)
        setStatus(result.message)
      }
      compilingRef.current = false
      setCompiling(false)
      return result
    },
    [clearOnError, successStatus]
  )

  return { pdf, status, compiling, compile, setStatus }
}

export const useCompiledPdf = (source: string) => {
  const cached = pdfCache.get(source) ?? null
  const [pdf, setPdf] = useState<Uint8Array | null>(cached)
  const [status, setStatus] = useState(cached ? "Compiled" : "Rendering…")
  const [compiling, setCompiling] = useState(cached == null)

  useEffect(() => {
    const hit = pdfCache.get(source)
    if (hit) {
      setPdf(hit)
      setStatus("Compiled")
      setCompiling(false)
      return
    }

    let cancelled = false
    setPdf(null)
    setCompiling(true)
    setStatus("Rendering…")

    compileSource(source).then((result) => {
      if (cancelled) return
      if (result.ok) {
        setPdf(result.pdf)
        setStatus("Compiled")
      } else {
        setPdf(null)
        setStatus(result.message)
      }
      setCompiling(false)
    })

    return () => {
      cancelled = true
    }
  }, [source])

  return { pdf, status, compiling }
}
