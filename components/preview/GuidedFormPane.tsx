"use client"

import { useCallback, useMemo, useState } from "react"

import { EducationStep } from "@/components/guided/steps/EducationStep"
import { ExperienceStep } from "@/components/guided/steps/ExperienceStep"
import { IdentityStep } from "@/components/guided/steps/IdentityStep"
import { ProjectsStep } from "@/components/guided/steps/ProjectsStep"
import { SkillsStep } from "@/components/guided/steps/SkillsStep"
import { GuidedResumeStateProvider } from "@/context/GuidedResumeProvider"
import type { GuidedDraft } from "@/types/guidedResume"

import { EditorStatusBar } from "./EditorStatusBar"

type GuidedFormPaneProps = {
  draft: GuidedDraft
  setDraft: (action: GuidedDraft | ((current: GuidedDraft) => GuidedDraft)) => void
  status: string
  compiling: boolean
  onCompile: () => void
}

export const GuidedFormPane = ({
  draft,
  setDraft,
  status,
  compiling,
  onCompile,
}: GuidedFormPaneProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const clearError = useCallback((key: string) => {
    setErrors((current) => {
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }, [])

  const flushDraft = useCallback(() => {}, [])

  const value = useMemo(
    () => ({
      draft,
      setDraft,
      errors,
      setErrors,
      clearError,
      draftStatus: "saved" as const,
      flushDraft,
    }),
    [clearError, draft, errors, flushDraft, setDraft]
  )

  return (
    <section
      aria-label="Guided form"
      className="flex min-h-0 flex-col border-b border-neutral-200/80 bg-white lg:border-r lg:border-b-0"
    >
      <GuidedResumeStateProvider value={value}>
        <div className="min-h-0 flex-1 space-y-10 overflow-y-auto px-4 py-5 sm:px-5">
          <IdentityStep />
          <ExperienceStep />
          <EducationStep />
          <SkillsStep />
          <ProjectsStep />
        </div>
      </GuidedResumeStateProvider>
      <EditorStatusBar status={status} compiling={compiling} onCompile={onCompile} />
    </section>
  )
}
