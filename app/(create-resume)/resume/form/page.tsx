import type { Metadata } from "next"

import { GuidedFlow } from "@/components/guided/GuidedFlow"

export const metadata: Metadata = {
  title: "Create New Resume — it's just a resume.",
  description: "Step-by-step guided resume builder.",
}

const NewResumePage = () => {
  return <GuidedFlow />
}

export default NewResumePage

