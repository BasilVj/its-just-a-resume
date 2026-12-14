"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type SetStateAction,
} from "react"
import { useSearchParams } from "next/navigation"

import { createEmptyDraft } from "@/lib/guidedResume/draft"
import { loadResume, saveResume } from "@/lib/resumeLibrary/storage"
import type { GuidedDraft, GuidedResumeContextValue } from "@/types/guidedResume"

const GuidedResumeContext = createContext<GuidedResumeContextValue | null>(null)

export const GuidedResumeStateProvider = ({
  value,
  children,
}: {
  value: GuidedResumeContextValue
  children: ReactNode
}) => {
  return (
    <GuidedResumeContext.Provider value={value}>{children}</GuidedResumeContext.Provider>
  )
}

export const GuidedResumeProvider = ({ children }: { children: ReactNode }) => {
  const searchParams = useSearchParams()
  const resumeId = searchParams.get("id")
  const [draft, setDraftState] = useState<GuidedDraft>(createEmptyDraft)
  const [draftStatus, setDraftStatus] = useState<"saving" | "saved">("saved")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const draftRef = useRef(draft)
  const loadedId = useRef<string | null>(null)
  const timer = useRef(0)

  useEffect(() => {
    loadedId.current = resumeId
    if (!resumeId) {
      const empty = createEmptyDraft()
      draftRef.current = empty
      setDraftState(empty)
      setDraftStatus("saved")
      return () => window.clearTimeout(timer.current)
    }

    const saved = loadResume(resumeId)
    const next =
      saved?.kind === "form" ? (saved.draft ?? createEmptyDraft()) : createEmptyDraft()
    draftRef.current = next
    setDraftState(next)
    setDraftStatus("saved")
    return () => window.clearTimeout(timer.current)
  }, [resumeId])

  const scheduleSave = useCallback((next: GuidedDraft, flush: boolean) => {
    const id = loadedId.current
    if (!id || typeof window === "undefined") return

    const write = () => {
      const saved = loadResume(id)
      if (!saved || saved.kind !== "form") return
      saveResume({ ...saved, draft: next, updatedAt: Date.now() })
      setDraftStatus("saved")
    }

    window.clearTimeout(timer.current)
    if (flush) {
      write()
      return
    }

    setDraftStatus("saving")
    timer.current = window.setTimeout(write, 400)
  }, [])

  const setDraft = useCallback(
    (action: SetStateAction<GuidedDraft>) => {
      const current = draftRef.current
      const next = typeof action === "function" ? action(current) : action
      draftRef.current = next
      setDraftState(next)
      scheduleSave(next, false)
    },
    [scheduleSave]
  )

  const clearError = useCallback((key: string) => {
    setErrors((current) => {
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }, [])

  const flushDraft = useCallback(
    (next?: GuidedDraft) => {
      const value = next ?? draftRef.current
      draftRef.current = value
      setDraftState(value)
      scheduleSave(value, true)
    },
    [scheduleSave]
  )

  return (
    <GuidedResumeContext.Provider
      value={{
        draft,
        setDraft,
        errors,
        setErrors,
        clearError,
        draftStatus,
        flushDraft,
      }}
    >
      {children}
    </GuidedResumeContext.Provider>
  )
}

export const useGuidedResume = () => {
  const context = useContext(GuidedResumeContext)
  if (!context) {
    throw new Error("useGuidedResume must be used within GuidedResumeProvider")
  }
  return context
}
