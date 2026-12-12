import type {
  GuidedDraft,
  GuidedExperience,
  GuidedSkillCategory,
} from "@/types/guided-resume"
import type { ResumePreview } from "@/types/resume"

import { buildResumeTex } from "@/lib/latex/build-resume-tex"

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i

const parseContact = (contact: string) => {
  const parts = contact
    .split("•")
    .map((part) => part.trim())
    .filter(Boolean)
  let email = ""
  let github = ""
  const location: string[] = []

  for (const part of parts) {
    const emailMatch = part.match(EMAIL)
    if (emailMatch && part === emailMatch[0]) {
      email = emailMatch[0]
      continue
    }
    if (/github\.com\//i.test(part)) {
      github = part.replace(/^https?:\/\//i, "")
      continue
    }
    location.push(part)
  }

  return { email, github, location: location.join(" • ") }
}

const parseDates = (dates: string) => {
  const [start = "", end = ""] = dates.split(" — ").map((part) => part.trim())
  const present = /^pres\.?$/i.test(end)
  return { start, end: present ? "" : end, present }
}

const parseRole = (title: string) => {
  const marker = " — "
  const index = title.indexOf(marker)
  if (index === -1) return { company: "", title }
  return {
    company: title.slice(0, index).trim(),
    title: title.slice(index + marker.length).trim(),
  }
}

const toExperience = (preview: ResumePreview): GuidedExperience[] => {
  return (preview.experience?.roles ?? []).map((role, index) => {
    const dates = parseDates(role.dates)
    const place = parseRole(role.title)
    return {
      id: `preview-role-${index}`,
      title: place.title,
      company: place.company,
      location: "",
      start: dates.start,
      end: dates.end,
      present: dates.present,
      bullets: role.bullets,
    }
  })
}

const toSkills = (preview: ResumePreview): GuidedSkillCategory[] => {
  const skills = preview.skills
  if (!skills?.line.trim()) return []
  const name = (skills.prefix ?? skills.label).replace(/:$/, "").trim()
  const tags = skills.line
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
  if (!name && tags.length === 0) return []
  return [{ id: "preview-skills", name, tags }]
}

const toDraft = (preview: ResumePreview): GuidedDraft => {
  const contact = parseContact(preview.contact)
  return {
    step: 1,
    prevStep: null,
    identity: {
      fullName: preview.name,
      headline: "",
      email: contact.email,
      phone: "",
      location: contact.location,
      github: contact.github,
      linkedin: "",
    },
    experience: toExperience(preview),
    education: [],
    skills: toSkills(preview),
    projects: [],
    customSections: [],
  }
}

export const previewToTex = (preview: ResumePreview) => {
  return buildResumeTex(toDraft(preview))
}
