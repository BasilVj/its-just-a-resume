import type { Metadata } from "next"

import { LatexFlow } from "@/components/latex/LatexFlow"

export const metadata: Metadata = {
  title: "Create New Resume — it's just a resume.",
  description: "Direct LaTeX stream compilation for a raw .tex resume.",
}

const LatexResumePage = () => {
  return <LatexFlow />
}

export default LatexResumePage
