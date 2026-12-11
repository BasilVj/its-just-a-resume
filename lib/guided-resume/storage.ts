import { storedDraftSchema } from "@/lib/guided-resume/schema"
import { createEmptyDraft } from "@/lib/guided-resume/draft"
import type { GuidedDraft, DraftStatus } from "@/types/guided-resume"

export const GUIDED_DRAFT_STORAGE_KEY = "guided-resume-draft"
export const GUIDED_PREVIEW_STORAGE_KEY = "guided-resume-preview"

const serverDraft = createEmptyDraft()
let currentDraft = serverDraft
let loaded = false
let status: DraftStatus = "saved"
let saveTimer = 0

const draftListeners = new Set<() => void>()
const statusListeners = new Set<() => void>()

const emitDraft = () => {
  draftListeners.forEach((listener) => listener())
}

const setStatus = (next: DraftStatus) => {
  if (status === next) return
  status = next
  statusListeners.forEach((listener) => listener())
}

export const readGuidedDraft = (): GuidedDraft | null => {
  if (typeof window === "undefined") return null

  try {
    const raw = window.localStorage.getItem(GUIDED_DRAFT_STORAGE_KEY)
    if (!raw) return null
    const parsed = storedDraftSchema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : null
  } catch {
    return null
  }
}

export const writeGuidedDraft = (draft: GuidedDraft) => {
  window.localStorage.setItem(GUIDED_DRAFT_STORAGE_KEY, JSON.stringify(draft))
}

const clearPendingSave = () => {
  if (typeof window === "undefined") return
  window.clearTimeout(saveTimer)
  saveTimer = 0
}

const clearActiveDraft = (emit: boolean) => {
  currentDraft = createEmptyDraft()
  loaded = true
  clearPendingSave()
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(GUIDED_DRAFT_STORAGE_KEY)
  }
  if (!emit) return
  setStatus("saved")
  emitDraft()
}

export const resetActiveDraft = () => {
  clearActiveDraft(true)
}

export const commitDraftToPreview = (draft: GuidedDraft) => {
  clearPendingSave()
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      GUIDED_PREVIEW_STORAGE_KEY,
      JSON.stringify({ status: "preview", draft })
    )
  }
  clearActiveDraft(false)
}

export const readPreviewDraft = (): GuidedDraft | null => {
  if (typeof window === "undefined") return null

  try {
    const raw = window.localStorage.getItem(GUIDED_PREVIEW_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { status?: string; draft?: unknown }
    if (parsed.status !== "preview") return null
    const draft = storedDraftSchema.safeParse(parsed.draft)
    return draft.success ? draft.data : null
  } catch {
    return null
  }
}

const ensureLoaded = () => {
  if (loaded || typeof window === "undefined") return
  loaded = true
  currentDraft = readGuidedDraft() ?? serverDraft
}

export const getDraftSnapshot = () => {
  ensureLoaded()
  return currentDraft
}

export const getServerDraft = () => {
  return serverDraft
}

export const subscribeDraft = (listener: () => void) => {
  draftListeners.add(listener)
  return () => {
    draftListeners.delete(listener)
  }
}

export const getStatusSnapshot = () => {
  return status
}

export const getServerStatus = (): DraftStatus => {
  return "saved"
}

export const subscribeStatus = (listener: () => void) => {
  statusListeners.add(listener)
  return () => {
    statusListeners.delete(listener)
  }
}

export const replaceDraft = (next: GuidedDraft, mode: "schedule" | "flush") => {
  currentDraft = next
  loaded = true
  emitDraft()

  if (typeof window === "undefined") return

  if (mode === "flush") {
    window.clearTimeout(saveTimer)
    writeGuidedDraft(next)
    setStatus("saved")
    return
  }

  setStatus("saving")
  window.clearTimeout(saveTimer)
  saveTimer = window.setTimeout(() => {
    writeGuidedDraft(currentDraft)
    setStatus("saved")
  }, 400)
}
