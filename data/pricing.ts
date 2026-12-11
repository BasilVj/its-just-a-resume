export const FREE_VAULT_CAP = 10

export type Cadence = "annual" | "monthly"

export type PricingFeature = {
  lead: string
  rest?: string
}

export type FaqIcon = "help" | "cancel" | "history" | "ats"

export const planCardClass =
  "justify-between gap-0 rounded-3xl py-5 shadow-card ring-neutral-200/80 [--card-spacing:--spacing(5)] sm:py-7 sm:[--card-spacing:--spacing(7)]"

export const cadenceCopy: Record<
  Cadence,
  { price: string; period: string; detail: string; cta: string }
> = {
  annual: {
    price: "$5",
    period: "/ Year",
    detail: "Billed annually at $5. No unexpected charges or recurring traps.",
    cta: "Upgrade to Pro — $5/yr",
  },
  monthly: {
    price: "$1",
    period: "/ Month",
    detail: "Billed monthly at $1. Cancel whenever you like with 1 click.",
    cta: "Upgrade to Pro — $1/mo",
  },
}

export const proFeatures: PricingFeature[] = [
  {
    lead: "Unlimited resumes",
    rest: " in encrypted vault",
  },
  {
    lead: "Unlimited custom .tex",
    rest: " code file imports",
  },
  {
    lead: "Priority background compilation queue",
  },
  {
    lead: "Auto BibTeX citation & publication ingestion",
  },
  {
    lead: "Custom domain",
    rest: " for public share links",
  },
  {
    lead: "Direct GitHub sync & automated repo commits on save",
  },
]

export const getStarterFeatures = (used: number): PricingFeature[] => {
  return [
    {
      lead: "10 Resumes",
      rest: ` stored in free vault (Currently using ${used})`,
    },
    {
      lead: "5 Custom LaTeX (.tex)",
      rest: " direct imports",
    },
    { lead: "Real-time compiler & live PDF preview" },
    { lead: "100% ATS parser verification badge" },
    { lead: "Zero watermarks or unwanted vendor branding" },
    { lead: "Client-side WebAssembly (WASM) execution" },
  ]
}

export const faqs: { icon: FaqIcon; title: string; body: string }[] = [
  {
    icon: "help",
    title: "Why is Pro only $5/year?",
    body: "Because running LaTeX in WebAssembly costs us almost nothing in server compute. We don't believe in charging rent on your career or holding your professional credentials hostage.",
  },
  {
    icon: "cancel",
    title: "Can I cancel anytime?",
    body: "Yes, with one single click directly from your workspace settings. No calling support lines, no retention interrogations. Your existing 10 resumes stay intact forever.",
  },
  {
    icon: "history",
    title: "What happens if I downgrade?",
    body: "All your resumes remain safe in your vault in read-only and export mode. You never lose a single line of .tex or your compilation history. You can still compile and download anytime.",
  },
  {
    icon: "ats",
    title: "ATS Compatibility Guarantee",
    body: "Every template compiles strict Type-1 font-embedded vector PDFs with 100% parse rates in Workday, Lever, Greenhouse, and Taleo. Zero weird table traps or invisible glyphs.",
  },
]
