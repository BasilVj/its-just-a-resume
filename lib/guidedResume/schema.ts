import { z } from "zod"

import {
  createEducation,
  createExperience,
  createProject,
  createSkillCategory,
  emptyIdentity,
  stripDraft,
} from "@/lib/guidedResume/draft"
import type { GuidedDraft } from "@/types/guidedResume"

const text = z.string().catch("")

const required = (message: string) => z.string().trim().min(1, message)

const experienceItemSchema = z.object({
  id: z.string(),
  title: required("Role title is required"),
  company: required("Company name is required"),
  location: z.string(),
  start: z.string(),
  end: z.string(),
  present: z.boolean(),
  bullets: z.array(z.string()),
})

const educationItemSchema = z.object({
  id: z.string(),
  degree: required("Degree is required"),
  institution: required("Institution is required"),
  year: z.string(),
  honors: z.string(),
  highlights: z.string(),
})

const skillCategorySchema = z.object({
  id: z.string(),
  name: required("Category name is required"),
  tags: z.array(z.string().trim().min(1)).min(1, "Add at least one tag"),
})

const projectItemSchema = z.object({
  id: z.string(),
  name: required("Project name is required"),
  link: z.string(),
  stack: z.string(),
  bullets: z.array(z.string()),
})

const identitySchema = z.object({
  fullName: required("Full name is required"),
  headline: required("Target role is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email"),
  phone: z.string(),
  location: z.string(),
  portfolio: z.string(),
  github: z.string(),
  linkedin: z.string(),
  summary: z.string(),
})

const withId = <T extends { id: string }>(item: T): T => {
  return item.id ? item : { ...item, id: crypto.randomUUID() }
}

const isGithubUrl = (value: string) => {
  return /github\.com/i.test(value)
}

const descriptionToBullets = (description: string | undefined) => {
  return (description ?? "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
}

export const storedDraftSchema = z.object({
  step: z.number().int().min(1).max(5).catch(1),
  prevStep: z.number().int().min(1).max(5).nullable().catch(null),
  identity: z
    .object({
      fullName: text,
      headline: text,
      email: text,
      phone: text,
      location: text,
      github: text,
      portfolio: z.string().optional(),
      linkedin: text,
      summary: text,
    })
    .transform((identity) => {
      const summary = identity.summary ?? ""
      if (identity.portfolio !== undefined) {
        return { ...identity, portfolio: identity.portfolio, summary }
      }
      const github = identity.github.trim()
      if (github && !isGithubUrl(github)) {
        return { ...identity, github: "", portfolio: github, summary }
      }
      return { ...identity, portfolio: "", summary }
    })
    .catch({ ...emptyIdentity }),
  experience: z
    .array(
      z
        .object({
          id: text,
          title: text,
          company: text,
          location: text,
          start: text,
          end: text,
          present: z.boolean().catch(false),
          bullets: z.array(text).catch([]),
        })
        .transform(withId)
    )
    .catch([]),
  education: z
    .array(
      z
        .object({
          id: text,
          degree: text,
          institution: text,
          year: text,
          honors: text,
          highlights: text,
        })
        .transform(withId)
    )
    .catch([]),
  skills: z
    .array(
      z
        .object({
          id: text,
          name: text,
          tags: z.array(text).catch([]),
        })
        .transform(withId)
    )
    .catch([]),
  projects: z
    .array(
      z
        .object({
          id: text,
          name: text,
          link: text,
          stack: text,
          description: z.string().optional(),
          bullets: z.array(text).optional(),
        })
        .transform((project) =>
          withId({
            id: project.id,
            name: project.name,
            link: project.link,
            stack: project.stack,
            bullets:
              project.bullets !== undefined
                ? project.bullets
                : descriptionToBullets(project.description),
          })
        )
    )
    .catch([]),
  customSections: z
    .array(
      z
        .object({
          id: text,
          title: text,
          body: text,
        })
        .transform(withId)
    )
    .catch([]),
})

const stepSchemas = {
  1: identitySchema,
  2: z.array(experienceItemSchema),
  3: z.array(educationItemSchema),
  4: z.array(skillCategorySchema),
  5: z.array(projectItemSchema),
} as const

const withVisibleEntry = (draft: GuidedDraft, step: number): GuidedDraft => {
  if (step === 2 && draft.experience.length === 0) {
    return { ...draft, experience: [createExperience()] }
  }
  if (step === 3 && draft.education.length === 0) {
    return { ...draft, education: [createEducation()] }
  }
  if (step === 4 && draft.skills.length === 0) {
    return { ...draft, skills: [createSkillCategory()] }
  }
  if (step === 5 && draft.projects.length === 0) {
    return { ...draft, projects: [createProject()] }
  }
  return draft
}

const keepBlankStepEntries = (
  original: GuidedDraft,
  stripped: GuidedDraft,
  step: number
): GuidedDraft => {
  if (
    step === 2 &&
    original.experience.length > 0 &&
    stripped.experience.length === 0
  ) {
    return { ...stripped, experience: original.experience }
  }
  if (
    step === 3 &&
    original.education.length > 0 &&
    stripped.education.length === 0
  ) {
    return { ...stripped, education: original.education }
  }
  if (
    step === 4 &&
    original.skills.length > 0 &&
    stripped.skills.length === 0
  ) {
    return { ...stripped, skills: original.skills }
  }
  if (
    step === 5 &&
    original.projects.length > 0 &&
    stripped.projects.length === 0
  ) {
    return { ...stripped, projects: original.projects }
  }
  return stripped
}

const stepValue = (step: number, draft: GuidedDraft) => {
  switch (step) {
    case 1:
      return draft.identity
    case 2:
      return draft.experience
    case 3:
      return draft.education
    case 4:
      return draft.skills
    case 5:
      return draft.projects
    default:
      return null
  }
}

const stepPrefix = (step: number) => {
  switch (step) {
    case 1:
      return "identity"
    case 2:
      return "experience"
    case 3:
      return "education"
    case 4:
      return "skills"
    case 5:
      return "projects"
    default:
      return "draft"
  }
}

export type StepValidation =
  | { success: true; draft: GuidedDraft }
  | { success: false; draft: GuidedDraft; errors: Record<string, string> }

export const validateStep = (step: number, draft: GuidedDraft): StepValidation => {
  const cleaned = withVisibleEntry(
    keepBlankStepEntries(draft, stripDraft(draft), step),
    step
  )
  const schema = stepSchemas[step as keyof typeof stepSchemas]
  if (!schema) return { success: true, draft: cleaned }

  const result = schema.safeParse(stepValue(step, cleaned))
  if (result.success) return { success: true, draft: cleaned }

  const prefix = stepPrefix(step)
  const errors: Record<string, string> = {}
  for (const issue of result.error.issues) {
    const key = issue.path.length
      ? `${prefix}.${issue.path.join(".")}`
      : prefix
    if (!errors[key]) errors[key] = issue.message
  }

  return { success: false, draft: cleaned, errors }
}
