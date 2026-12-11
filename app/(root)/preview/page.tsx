import type { Metadata } from "next"

import { PreviewWorkspace } from "@/components/preview/PreviewWorkspace"

export const metadata: Metadata = {
  title: "Preview — it's just a resume.",
  description: "Edit raw TeX and preview the compiled PDF.",
}

const PreviewPage = () => {
  return <PreviewWorkspace />
}

export default PreviewPage

