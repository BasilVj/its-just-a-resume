export type ResumeBadgeTone = "ready" | "neutral" | "draft"

export type ResumeFilter = "all" | "drafts" | "starred"

export type ResumeSort = "edited" | "title" | "target"

export type Resume = {
  id: string
  title: string
  target: string
  starred: boolean
  badge: {
    label: string
    tone: ResumeBadgeTone
  }
  editedLabel: string
  editedAt: number
  editedTone: ResumeBadgeTone
  tex: string
}
