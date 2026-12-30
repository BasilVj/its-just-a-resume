import type {
  GuidedCustomSection,
  GuidedDraft,
  GuidedEducation,
  GuidedExperience,
  GuidedIdentity,
  GuidedProject,
  GuidedSkillCategory,
} from "@/types/guidedResume"

export const emptyIdentity: GuidedIdentity = {
  fullName: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  portfolio: "",
  github: "",
  linkedin: "",
  summary: "",
}

export const createId = () => {
  return crypto.randomUUID()
}

export const createEmptyDraft = (): GuidedDraft => {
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

export const createExperience = (): GuidedExperience => {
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

export const createEducation = (): GuidedEducation => {
  return {
    id: createId(),
    degree: "",
    institution: "",
    year: "",
    honors: "",
    highlights: "",
  }
}

export const createSkillCategory = (): GuidedSkillCategory => {
  return {
    id: createId(),
    name: "",
    tags: [],
  }
}

export const createProject = (): GuidedProject => {
  return {
    id: createId(),
    name: "",
    link: "",
    stack: "",
    bullets: [],
  }
}

export const createCustomSection = (): GuidedCustomSection => {
  return {
    id: createId(),
    title: "",
    body: "",
  }
}

export const updateById = <T extends { id: string }>(
  items: T[],
  id: string,
  patch: Partial<T>
) => {
  return items.map((item) => (item.id === id ? { ...item, ...patch } : item))
}

export const removeById = <T extends { id: string }>(items: T[], id: string) => {
  return items.filter((item) => item.id !== id)
}

const filled = (value: string) => {
  return value.trim().length > 0
}

export const stripDraft = (draft: GuidedDraft): GuidedDraft => {
  const identity = {
    fullName: draft.identity.fullName.trim(),
    headline: draft.identity.headline.trim(),
    email: draft.identity.email.trim(),
    phone: draft.identity.phone.trim(),
    location: draft.identity.location.trim(),
    portfolio: draft.identity.portfolio.trim(),
    github: draft.identity.github.trim(),
    linkedin: draft.identity.linkedin.trim(),
    summary: (draft.identity.summary ?? "").trim(),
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
      bullets: item.bullets.map((bullet) => bullet.trim()).filter(Boolean),
    }))
    .filter(
      (item) =>
        filled(item.name) ||
        filled(item.link) ||
        filled(item.stack) ||
        item.bullets.length > 0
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
