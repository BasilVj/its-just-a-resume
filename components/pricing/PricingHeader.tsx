import { BillingCadenceToggle } from "@/components/pricing/billing-cadence"
import { Badge } from "@/components/ui/badge"

export const PricingHeader = () => {
  return (
    <header className="flex flex-col justify-between gap-6 pb-6 md:flex-row md:items-end sm:pb-8">
      <div className="max-w-2xl">
        <Badge
          variant="outline"
          className="mb-3 h-auto gap-2 rounded-full border-emerald-200/80 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-800"
        >
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          Account & Billing
          <span className="text-emerald-400">//</span>
          Transparent Tiers
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
          Simple, honest pricing.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 md:text-base">
          No sneaky $3 trial renewals that charge you $50 later. Keep 10
          resumes 100% free, forever. Upgrade to Pro for unlimited firepower.
        </p>
      </div>
      <BillingCadenceToggle />
    </header>
  )
}
