"use client"

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type SetStateAction,
} from "react"

import {
  getDraftSnapshot,
  getServerDraft,
  getServerStatus,
  getStatusSnapshot,
  replaceDraft,
  subscribeDraft,
  subscribeStatus,
} from "@/lib/guided-resume/storage"
import type { GuidedDraft, GuidedResumeContextValue } from "@/types/guided-resume"

const GuidedResumeContext = createContext<GuidedResumeContextValue | null>(null)

export const GuidedResumeProvider = ({ children }: { children: ReactNode }) => {
  const draft = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    getServerDraft
  )
  const draftStatus = useSyncExternalStore(
    subscribeStatus,
    getStatusSnapshot,
    getServerStatus
  )
  const [errors, setErrors] = useState<Record<string, string>>({})

  const setDraft = useCallback((action: SetStateAction<GuidedDraft>) => {
    const current = getDraftSnapshot()
    const next = typeof action === "function" ? action(current) : action
    replaceDraft(next, "schedule")
  }, [])

  const clearError = useCallback((key: string) => {
    setErrors((current) => {
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }, [])

  const flushDraft = useCallback((next?: GuidedDraft) => {
    replaceDraft(next ?? getDraftSnapshot(), "flush")
  }, [])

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
