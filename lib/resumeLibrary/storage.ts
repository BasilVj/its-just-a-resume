import { z } from "zod"

import { createEmptyDraft } from "@/lib/guidedResume/draft"
import { storedDraftSchema } from "@/lib/guidedResume/schema"
import type { GuidedDraft } from "@/types/guidedResume"

export type ResumeKind = "form" | "latex"
export type ResumeStatus = "draft" | "completed"

export type SavedResume = {
  id: string
  starred: boolean
  title: string
  updatedAt: number
  kind: ResumeKind
  status: ResumeStatus
  draft: GuidedDraft | null
  tex: string | null
}

const KEY = "resume-library"

const emptyResumes: SavedResume[] = []
let current: SavedResume[] = emptyResumes
let loaded = false
const listeners = new Set<() => void>()

const storedResumeSchema = z
  .object({
    id: z.string().min(1),
    starred: z.boolean().catch(false),
    title: z.string().catch(""),
    updatedAt: z.number().catch(0),
    kind: z.enum(["form", "latex"]).optional(),
    origin: z.enum(["guided", "latex"]).optional(),
    status: z.enum(["draft", "completed"]),
    draft: storedDraftSchema.nullable().catch(null),
    tex: z.string().nullable().catch(null),
  })
  .transform((item): SavedResume | null => {
    const kind =
      item.kind ??
      (item.origin === "guided"
        ? "form"
        : item.origin === "latex"
          ? "latex"
          : null)
    if (!kind) return null
    return {
      id: item.id,
      starred: item.starred,
      title: item.title,
      updatedAt: item.updatedAt,
      kind,
      status: item.status,
      draft: item.draft,
      tex: item.tex,
    }
  })

const parseResumes = (value: unknown): SavedResume[] => {
  const parsed = z.array(z.unknown()).safeParse(value)
  if (!parsed.success) return []
  return parsed.data.flatMap((item) => {
    const resume = storedResumeSchema.safeParse(item)
    return resume.success && resume.data ? [resume.data] : []
  })
}

const readStored = (): SavedResume[] => {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return []
    return parseResumes(JSON.parse(raw))
  } catch {
    return []
  }
}

const notify = () => {
  listeners.forEach((listener) => listener())
}

export const loadResumes = (): SavedResume[] => {
  if (typeof window === "undefined") return emptyResumes
  if (!loaded) {
    loaded = true
    current = readStored()
  }
  return current
}

export const saveResumes = (next: SavedResume[]) => {
  if (typeof window === "undefined") return
  loaded = true
  current = next
  window.localStorage.setItem(KEY, JSON.stringify(next))
  notify()
}

export const loadResume = (id: string) => {
  return loadResumes().find((item) => item.id === id) ?? null
}

export const saveResume = (resume: SavedResume) => {
  const list = loadResumes()
  const exists = list.some((item) => item.id === resume.id)
  const next = exists
    ? list.map((item) => (item.id === resume.id ? resume : item))
    : [resume, ...list]
  saveResumes(next)
}

export const subscribeResumes = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const newResume = (
  kind: ResumeKind,
  patch: Partial<Pick<SavedResume, "title" | "tex" | "draft" | "status">> = {}
): SavedResume => {
  return {
    id: crypto.randomUUID(),
    starred: false,
    title: patch.title ?? "",
    updatedAt: Date.now(),
    kind,
    status: patch.status ?? "draft",
    draft:
      patch.draft !== undefined
        ? patch.draft
        : kind === "form"
          ? createEmptyDraft()
          : null,
    tex: patch.tex ?? null,
  }
}
