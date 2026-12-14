import { Suspense } from "react"
import type { Metadata } from "next"

import { PreviewWorkspace } from "@/components/preview/PreviewWorkspace"

export const metadata: Metadata = {
  title: "Preview — it's just a resume.",
  description: "Edit raw TeX and preview the compiled PDF.",
}

const PreviewPage = () => {
  return (
    <Suspense fallback={null}>
      <PreviewWorkspace />
    </Suspense>
  )
}

export default PreviewPage

