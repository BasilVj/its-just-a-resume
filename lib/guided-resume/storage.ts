import { storedDraftSchema } from "@/lib/guided-resume/schema"
import { createEmptyDraft } from "@/lib/guided-resume/draft"
import type { GuidedDraft, DraftStatus } from "@/types/guided-resume"

export const GUIDED_DRAFT_STORAGE_KEY = "guided-resume-draft"

const serverDraft = createEmptyDraft()
let currentDraft = serverDraft
let loaded = false
let status: DraftStatus = "saved"
let saveTimer = 0

const draftListeners = new Set<() => void>()
const statusListeners = new Set<() => void>()

function emitDraft() {
  draftListeners.forEach((listener) => listener())
}

function setStatus(next: DraftStatus) {
  if (status === next) return
  status = next
  statusListeners.forEach((listener) => listener())
}

export function readGuidedDraft(): GuidedDraft | null {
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

export function writeGuidedDraft(draft: GuidedDraft) {
  window.localStorage.setItem(GUIDED_DRAFT_STORAGE_KEY, JSON.stringify(draft))
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  currentDraft = readGuidedDraft() ?? serverDraft
}

export function getDraftSnapshot() {
  ensureLoaded()
  return currentDraft
}

export function getServerDraft() {
  return serverDraft
}

export function subscribeDraft(listener: () => void) {
  draftListeners.add(listener)
  return () => {
    draftListeners.delete(listener)
  }
}

export function getStatusSnapshot() {
  return status
}

export function getServerStatus(): DraftStatus {
  return "saved"
}

export function subscribeStatus(listener: () => void) {
  statusListeners.add(listener)
  return () => {
    statusListeners.delete(listener)
  }
}

export function replaceDraft(next: GuidedDraft, mode: "schedule" | "flush") {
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
