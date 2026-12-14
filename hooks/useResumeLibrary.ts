"use client"

import { useSyncExternalStore } from "react"

import { isListedResume, toResumeCard } from "@/lib/resumeLibrary/present"
import {
  loadResumes,
  subscribeResumes,
  type SavedResume,
} from "@/lib/resumeLibrary/storage"

const noResumes: SavedResume[] = []

export const useResumeLibrary = () => {
  return useSyncExternalStore(subscribeResumes, loadResumes, () => noResumes)
}

export const useListedResumes = () => {
  const resumes = useResumeLibrary()
  return resumes.filter(isListedResume).map(toResumeCard)
}

export const useListedResumeCount = () => {
  const resumes = useResumeLibrary()
  return resumes.filter(isListedResume).length
}
