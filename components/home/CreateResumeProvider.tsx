"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

import { CreateResumeDialog } from "@/components/home/CreateResumeDialog"
import { ImportResumeDialog } from "@/components/home/ImportResumeDialog"

type CreateResumeContextValue = {
  openCreateResume: () => void
  openImportResume: () => void
}

const CreateResumeContext = createContext<CreateResumeContextValue | null>(
  null
)

export function CreateResumeProvider({
  children,
}: {
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const openCreateResume = useCallback(() => setOpen(true), [])
  const openImportResume = useCallback(() => {
    setOpen(false)
    setImportOpen(true)
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "n") {
        event.preventDefault()
        setOpen(true)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <CreateResumeContext.Provider value={{ openCreateResume, openImportResume }}>
      {children}
      <CreateResumeDialog
        open={open}
        onOpenChange={setOpen}
        onImport={openImportResume}
      />
      <ImportResumeDialog open={importOpen} onOpenChange={setImportOpen} />
    </CreateResumeContext.Provider>
  )
}

export function useCreateResume() {
  const context = useContext(CreateResumeContext)
  if (!context) {
    throw new Error("useCreateResume must be used within CreateResumeProvider")
  }
  return context
}
