import { Dispatch, SetStateAction } from "react"

export type GuidedIdentity = {
  fullName: string
  headline: string
  email: string
  phone: string
  location: string
  portfolio: string
  github: string
  linkedin: string
  summary: string
}

export type GuidedExperience = {
  id: string
  title: string
  company: string
  location: string
  start: string
  end: string
  present: boolean
  bullets: string[]
}

export type GuidedEducation = {
  id: string
  degree: string
  institution: string
  year: string
  honors: string
  highlights: string
}

export type GuidedSkillCategory = {
  id: string
  name: string
  tags: string[]
}

export type GuidedProject = {
  id: string
  name: string
  link: string
  stack: string
  bullets: string[]
}

export type GuidedCustomSection = {
  id: string
  title: string
  body: string
}

export type GuidedDraft = {
  step: number
  prevStep: number | null
  identity: GuidedIdentity
  experience: GuidedExperience[]
  education: GuidedEducation[]
  skills: GuidedSkillCategory[]
  projects: GuidedProject[]
  customSections: GuidedCustomSection[]
}

export type DraftStatus = "saving" | "saved"


export type GuidedResumeContextValue = {
  draft: GuidedDraft
  setDraft: Dispatch<SetStateAction<GuidedDraft>>
  errors: Record<string, string>
  setErrors: Dispatch<SetStateAction<Record<string, string>>>
  clearError: (key: string) => void
  draftStatus: DraftStatus
  flushDraft: (next?: GuidedDraft) => void
}