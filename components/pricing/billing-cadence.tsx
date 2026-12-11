"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { Lock, ShieldCheck } from "lucide-react"

import { cadenceCopy, type Cadence } from "@/data/pricing"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type BillingCadenceContextValue = {
  cadence: Cadence
  setCadence: (cadence: Cadence) => void
}

const BillingCadenceContext = createContext<BillingCadenceContextValue | null>(
  null
)

const useBillingCadence = () => {
  const value = useContext(BillingCadenceContext)
  if (!value) {
    throw new Error(
      "Billing cadence components must render inside BillingCadenceProvider"
    )
  }
  return value
}

export const BillingCadenceProvider = ({ children }: { children: ReactNode }) => {
  const [cadence, setCadenceState] = useState<Cadence>("annual")
  const setCadence = (next: Cadence) => {
    setCadenceState(next)
  }

  return (
    <BillingCadenceContext.Provider value={{ cadence, setCadence }}>
      {children}
    </BillingCadenceContext.Provider>
  )
}

export const BillingCadenceToggle = () => {
  const { cadence, setCadence } = useBillingCadence()

  return (
    <div className="flex shrink-0 flex-col gap-2 sm:items-end">
      <span className="font-mono text-xs font-medium tracking-wider text-neutral-400 uppercase">
        Billing Cadence
      </span>
      <ToggleGroup
        spacing={0}
        value={[cadence]}
        onValueChange={(next) => {
          const selected = next[0]
          if (selected === "annual" || selected === "monthly") {
            setCadence(selected)
          }
        }}
        className="rounded-xl border border-neutral-200/80 bg-white p-1 shadow-subtle"
        aria-label="Billing cadence"
      >
        <ToggleGroupItem
          value="annual"
          className="h-auto gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-neutral-600 hover:bg-transparent hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-white aria-pressed:hover:bg-foreground aria-pressed:hover:text-white"
        >
          Annual
          <Badge className="h-auto rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-brand">
            Save 50%
          </Badge>
        </ToggleGroupItem>
        <ToggleGroupItem
          value="monthly"
          className="h-auto rounded-lg px-3.5 py-1.5 text-xs font-medium text-neutral-600 hover:bg-transparent hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-white aria-pressed:hover:bg-foreground aria-pressed:hover:text-white"
        >
          Monthly
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

export const ProPlanOffer = ({
  header,
  features,
}: {
  header: ReactNode
  features: ReactNode
}) => {
  const { cadence } = useBillingCadence()
  const pro = cadenceCopy[cadence]

  return (
    <>
      <div className="relative z-10 flex flex-col">
        {header}
        <CardContent className="py-5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight text-white">
              {pro.price}
            </span>
            <span className="font-mono text-xs tracking-wide text-neutral-400 uppercase">
              {pro.period}
            </span>
          </div>
          <CardDescription className="mt-2 text-xs leading-relaxed text-neutral-400">
            {pro.detail}
          </CardDescription>
        </CardContent>
        {features}
      </div>
      <CardFooter className="relative z-10 flex-col items-stretch gap-2.5 border-0 bg-transparent pt-6 sm:pt-8">
        <Button
          type="button"
          className="h-auto w-full gap-2 rounded-xl bg-brand py-3 font-mono text-xs font-semibold tracking-wider text-brand-foreground uppercase shadow-button hover:scale-[1.01] hover:bg-brand-hover active:scale-[0.99]"
        >
          <ShieldCheck className="size-[17px]" />
          {pro.cta}
        </Button>
        <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-neutral-400 sm:gap-3">
          <span className="flex items-center gap-1">
            <Lock className="size-3 text-emerald-400" />
            Stripe encrypted
          </span>
          <span>•</span>
          <span>Cancel anytime in 1-click</span>
        </div>
      </CardFooter>
    </>
  )
}
