import type {
  GuidedCustomSection,
  GuidedDraft,
  GuidedEducation,
  GuidedExperience,
  GuidedIdentity,
  GuidedProject,
  GuidedSkillCategory,
} from "@/types/guided-resume"

export const emptyIdentity: GuidedIdentity = {
  fullName: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  github: "",
  linkedin: "",
}

export function createId() {
  return crypto.randomUUID()
}

export function createEmptyDraft(): GuidedDraft {
  return {
    step: 1,
    prevStep: null,
    identity: { ...emptyIdentity },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    customSections: [],
  }
}

export function createExperience(): GuidedExperience {
  return {
    id: createId(),
    title: "",
    company: "",
    location: "",
    start: "",
    end: "",
    present: false,
    bullets: [],
  }
}

export function createEducation(): GuidedEducation {
  return {
    id: createId(),
    degree: "",
    institution: "",
    year: "",
    honors: "",
    highlights: "",
  }
}

export function createSkillCategory(): GuidedSkillCategory {
  return {
    id: createId(),
    name: "",
    tags: [],
  }
}

export function createProject(): GuidedProject {
  return {
    id: createId(),
    name: "",
    link: "",
    stack: "",
    description: "",
  }
}

export function createCustomSection(): GuidedCustomSection {
  return {
    id: createId(),
    title: "",
    body: "",
  }
}

export function updateById<T extends { id: string }>(
  items: T[],
  id: string,
  patch: Partial<T>
) {
  return items.map((item) => (item.id === id ? { ...item, ...patch } : item))
}

export function removeById<T extends { id: string }>(items: T[], id: string) {
  return items.filter((item) => item.id !== id)
}

function filled(value: string) {
  return value.trim().length > 0
}

export function stripDraft(draft: GuidedDraft): GuidedDraft {
  const identity = {
    fullName: draft.identity.fullName.trim(),
    headline: draft.identity.headline.trim(),
    email: draft.identity.email.trim(),
    phone: draft.identity.phone.trim(),
    location: draft.identity.location.trim(),
    github: draft.identity.github.trim(),
    linkedin: draft.identity.linkedin.trim(),
  }

  const experience = draft.experience
    .map((item) => ({
      ...item,
      title: item.title.trim(),
      company: item.company.trim(),
      location: item.location.trim(),
      start: item.start.trim(),
      end: item.present ? "" : item.end.trim(),
      bullets: item.bullets.map((bullet) => bullet.trim()).filter(Boolean),
    }))
    .filter(
      (item) =>
        filled(item.title) ||
        filled(item.company) ||
        filled(item.location) ||
        filled(item.start) ||
        filled(item.end) ||
        item.bullets.length > 0
    )

  const education = draft.education
    .map((item) => ({
      ...item,
      degree: item.degree.trim(),
      institution: item.institution.trim(),
      year: item.year.trim(),
      honors: item.honors.trim(),
      highlights: item.highlights.trim(),
    }))
    .filter(
      (item) =>
        filled(item.degree) ||
        filled(item.institution) ||
        filled(item.year) ||
        filled(item.honors) ||
        filled(item.highlights)
    )

  const skills = draft.skills
    .map((item) => ({
      ...item,
      name: item.name.trim(),
      tags: item.tags.map((tag) => tag.trim()).filter(Boolean),
    }))
    .filter((item) => filled(item.name) || item.tags.length > 0)

  const projects = draft.projects
    .map((item) => ({
      ...item,
      name: item.name.trim(),
      link: item.link.trim(),
      stack: item.stack.trim(),
      description: item.description.trim(),
    }))
    .filter(
      (item) =>
        filled(item.name) ||
        filled(item.link) ||
        filled(item.stack) ||
        filled(item.description)
    )

  const customSections = draft.customSections
    .map((item) => ({
      ...item,
      title: item.title.trim(),
      body: item.body.trim(),
    }))
    .filter((item) => filled(item.title) || filled(item.body))

  return {
    ...draft,
    identity,
    experience,
    education,
    skills,
    projects,
    customSections,
  }
}
