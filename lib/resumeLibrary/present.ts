import { createEmptyDraft, stripDraft } from "@/lib/guidedResume/draft"
import type { GuidedDraft } from "@/types/guidedResume"
import { buildResumeTex } from "@/lib/latex/buildResumeTex"
import type { SavedResume } from "@/lib/resumeLibrary/storage"
import type { Resume, ResumeBadgeTone } from "@/types/resume"

let starter: string | null = null

const starterTex = () => {
  starter ??= buildResumeTex(createEmptyDraft())
  return starter
}

const isBlankTex = (tex: string | null) => {
  if (!tex) return true
  return tex.trim() === starterTex().trim()
}

const isBlankDraft = (draft: GuidedDraft) => {
  const stripped = stripDraft(draft)
  const identityFilled = Object.values(stripped.identity).some(
    (value) => value.length > 0
  )
  return (
    !identityFilled &&
    stripped.experience.length === 0 &&
    stripped.education.length === 0 &&
    stripped.skills.length === 0 &&
    stripped.projects.length === 0 &&
    stripped.customSections.length === 0
  )
}

export const isListedResume = (resume: SavedResume) => {
  if (resume.kind === "form") {
    if (resume.draft && !isBlankDraft(resume.draft)) return true
    return !isBlankTex(resume.tex)
  }
  if (resume.title.trim()) return true
  return !isBlankTex(resume.tex)
}

export const texForResume = (resume: SavedResume) => {
  if (resume.tex && resume.tex.trim()) return resume.tex
  if (resume.draft) return buildResumeTex(resume.draft)
  return starterTex()
}

const titleFromTex = (tex: string | null) => {
  if (!tex) return ""
  const match = tex.match(/\\newcommand\{\\fullname\}\{([^}]*)\}/)
  return match?.[1]?.trim() ?? ""
}

const editedLabel = (updatedAt: number) => {
  const elapsed = Math.max(0, Date.now() - updatedAt)
  const minutes = Math.floor(elapsed / 60000)
  if (minutes < 1) return "Edited just now"
  if (minutes < 60) return `Edited ${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `Edited ${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days === 1) return "Edited yesterday"
  if (days < 30) return `Edited ${days}d ago`
  return `Edited ${new Date(updatedAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  })}`
}

const cardCopy = (resume: SavedResume) => {
  const role = resume.draft?.identity.headline.trim() ?? ""
  const name = resume.draft?.identity.fullName.trim() ?? ""
  if (resume.kind === "form") {
    return {
      title: name || role || titleFromTex(resume.tex) || "Untitled resume",
      target: role || "Guided form",
    }
  }
  return {
    title: resume.title.trim() || titleFromTex(resume.tex) || "Untitled resume",
    target: "LaTeX",
  }
}

export const toResumeCard = (resume: SavedResume): Resume => {
  const completed = resume.status === "completed"
  const tone: ResumeBadgeTone = completed ? "ready" : "draft"
  const copy = cardCopy(resume)

  return {
    id: resume.id,
    title: copy.title,
    target: copy.target,
    starred: resume.starred,
    badge: {
      label: completed ? "Completed" : "Draft",
      tone,
    },
    editedLabel: editedLabel(resume.updatedAt),
    editedAt: resume.updatedAt,
    editedTone: tone,
    tex: texForResume(resume),
  }
}
