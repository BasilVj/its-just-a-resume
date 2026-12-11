import type { Metadata } from "next"

import { PricingScreen } from "@/components/pricing/PricingScreen"

export const metadata: Metadata = {
  title: "Pricing & Plans — it's just a resume.",
  description:
    "Simple, honest pricing. Keep 10 resumes free forever, or upgrade to Pro for unlimited resumes.",
}

const PricingPage = () => {
  return <PricingScreen />
}

export default PricingPage

