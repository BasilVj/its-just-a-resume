import { BadgeCheck, Zap } from "lucide-react"

import { ProPlanOffer } from "@/components/pricing/billing-cadence"
import { FeatureList } from "@/components/pricing/FeatureList"
import { planCardClass, proFeatures } from "@/data/pricing"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const ProPlanCard = () => {
  return (
    <Card
      className={`relative overflow-hidden bg-foreground text-white ring-0 ${planCardClass}`}
    >
      <div className="pointer-events-none absolute -top-16 -right-16 size-52 rounded-full bg-emerald-500/10 blur-3xl" />
      <ProPlanOffer
        header={<ProPlanHeader />}
        features={<ProPlanFeatures />}
      />
    </Card>
  )
}

const ProPlanHeader = () => {
  return (
    <CardHeader className="border-b border-neutral-800">
      <div>
        <p className="mb-1 block font-mono text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          Tier 02 // Unlimited
        </p>
        <CardTitle className="text-2xl font-bold tracking-tight text-white">
          Pro Architect
        </CardTitle>
      </div>
      <CardAction>
        <Badge className="h-auto gap-1.5 rounded-full border-emerald-500/30 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-semibold text-brand uppercase">
          <Zap className="size-3.5" />
          Recommended
        </Badge>
      </CardAction>
    </CardHeader>
  )
}

const ProPlanFeatures = () => {
  return (
    <CardContent className="border-t border-neutral-800 pt-4">
      <span className="mb-3.5 block font-mono text-xs font-medium tracking-wider text-emerald-400 uppercase">
        Everything in Starter, Plus:
      </span>
      <FeatureList
        features={proFeatures}
        icon={BadgeCheck}
        listClassName="flex flex-col gap-3 text-sm text-neutral-300"
        iconClassName="mt-0.5 size-[18px] shrink-0 text-brand"
        leadClassName="font-semibold text-white"
      />
    </CardContent>
  )
}
