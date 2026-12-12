import { stripDraft } from "@/lib/guided-resume/draft"
import type {
  GuidedCustomSection,
  GuidedDraft,
  GuidedEducation,
  GuidedExperience,
  GuidedIdentity,
  GuidedSkillCategory,
} from "@/types/guided-resume"

export type ResumeLinkLabel = "GitHub" | "Live Link"

export type ResumeProject = {
  name: string
  link: string
  linkLabel: ResumeLinkLabel | null
  stack: string
  description: string
}

export type ResumeDocument = {
  identity: GuidedIdentity
  skills: GuidedSkillCategory[]
  experience: GuidedExperience[]
  projects: ResumeProject[]
  education: GuidedEducation[]
  customSections: GuidedCustomSection[]
}

export type ResumeTemplate = {
  id: string
  render: (document: ResumeDocument) => string
}

const linkLabel = (link: string): ResumeLinkLabel | null => {
  if (!link) return null
  return /github\.com/i.test(link) ? "GitHub" : "Live Link"
}

export const toResumeDocument = (draft: GuidedDraft): ResumeDocument => {
  const data = stripDraft(draft)

  return {
    identity: data.identity,
    skills: data.skills,
    experience: data.experience,
    education: data.education,
    customSections: data.customSections,
    projects: data.projects.map((project) => ({
      name: project.name,
      link: project.link,
      linkLabel: linkLabel(project.link),
      stack: project.stack,
      description: project.description,
    })),
  }
}
