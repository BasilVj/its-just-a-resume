export type ResumeBadgeTone = "ready" | "neutral" | "draft"

export type ResumeRole = {
  title: string
  dates: string
  bullets: string[]
}

export type ResumeExperience = {
  label: string
  note?: string
  roles: ResumeRole[]
}

export type ResumeSkills = {
  label: string
  prefix?: string
  line: string
}

export type ResumePreview = {
  name: string
  contact: string
  experience?: ResumeExperience
  skills?: ResumeSkills
  footerLeft: string
  footerRight: string
}

export type ResumeFilter = "all" | "drafts" | "starred"

export type ResumeSort = "edited" | "title" | "target"

export type Resume = {
  id: string
  title: string
  target: string
  starred: boolean
  revisions?: number
  badge: {
    label: string
    tone: ResumeBadgeTone
  }
  pageLabel: string
  editedLabel: string
  editedAt: number
  editedTone: ResumeBadgeTone
  statusLabel: string
  preview: ResumePreview
}
