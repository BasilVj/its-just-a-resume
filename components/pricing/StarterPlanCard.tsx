"use client"

import { CircleCheck, Lock } from "lucide-react"

import { FeatureList } from "@/components/pricing/FeatureList"
import { getStarterFeatures, planCardClass } from "@/data/pricing"
import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import { getVaultUsage } from "@/util/vault"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const StarterPlanCard = () => {
  const { used } = getVaultUsage(useListedResumeCount())

  return (
    <Card className={`bg-white ${planCardClass}`}>
      <div className="flex flex-col">
        <CardHeader className="border-b border-neutral-200/80">
          <div>
            <p className="mb-1 block font-mono text-xs font-semibold tracking-wider text-neutral-400 uppercase">
              Tier 01 // Baseline
            </p>
            <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
              Starter Core
            </CardTitle>
          </div>
          <CardAction>
            <Badge className="h-auto gap-1.5 rounded-full border-[#232936] bg-[#232936] px-3 py-1 font-mono text-xs font-medium text-neutral-300">
              <span className="size-1.5 rounded-full bg-[#85D472]" />
              Active Plan
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="py-5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight text-foreground">
              $0
            </span>
            <span className="font-mono text-xs tracking-wide text-neutral-400 uppercase">
              / Lifetime Free
            </span>
          </div>
          <CardDescription className="mt-2 text-xs leading-relaxed text-neutral-500">
            Generous enough so job-seekers never hit an artificial wall
            mid-interview cycle. Designed to be completely unencumbered.
          </CardDescription>
        </CardContent>
        <CardContent className="border-t border-neutral-200/80 pt-4">
          <span className="mb-3.5 block font-mono text-xs font-medium tracking-wider text-neutral-400 uppercase">
            Included Capabilities
          </span>
          <FeatureList
            features={getStarterFeatures(used)}
            icon={CircleCheck}
            listClassName="flex flex-col gap-3 text-sm text-neutral-700"
            iconClassName="mt-0.5 size-[18px] shrink-0 text-emerald-600"
            leadClassName="font-semibold text-foreground"
          />
        </CardContent>
      </div>
      <CardFooter className="flex-col items-stretch gap-2 border-0 bg-transparent pt-6 sm:pt-8">
        <Button
          type="button"
          disabled
          variant="secondary"
          className="h-auto w-full cursor-default gap-2 rounded-xl bg-neutral-100 py-3 font-mono text-xs font-medium tracking-wider text-neutral-400 uppercase hover:bg-neutral-100 disabled:opacity-100"
        >
          <Lock className="size-4" />
          Current Plan Active
        </Button>
        <p className="text-center font-mono text-[11px] text-neutral-400">
          Default unmetered baseline access
        </p>
      </CardFooter>
    </Card>
  )
}
