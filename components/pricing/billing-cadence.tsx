"use client"

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react"
import { BadgeCheck, Lock, ShieldCheck, Zap } from "lucide-react"

import { FeatureList } from "@/components/pricing/FeatureList"
import {
  cadenceCopy,
  planCardClass,
  proFeatures,
  type Cadence,
} from "@/data/pricing"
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type BillingCadenceContextValue = {
  cadence: Cadence
  setCadence: (cadence: Cadence) => void
}

const BillingCadenceContext = createContext<BillingCadenceContextValue | null>(
  null
)

function useBillingCadence() {
  const value = useContext(BillingCadenceContext)
  if (!value) {
    throw new Error(
      "Billing cadence components must render inside BillingCadenceProvider"
    )
  }
  return value
}

export function BillingCadenceProvider({ children }: { children: ReactNode }) {
  const [cadence, setCadenceState] = useState<Cadence>("annual")
  const setCadence = useCallback((next: Cadence) => {
    setCadenceState(next)
  }, [])

  return (
    <BillingCadenceContext.Provider value={{ cadence, setCadence }}>
      {children}
    </BillingCadenceContext.Provider>
  )
}

export function BillingCadenceToggle() {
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

export function ProPlanCard() {
  const { cadence } = useBillingCadence()
  const pro = cadenceCopy[cadence]

  return (
    <Card
      className={`relative overflow-hidden bg-foreground text-white ring-0 ${planCardClass}`}
    >
      <div className="pointer-events-none absolute -top-16 -right-16 size-52 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="relative z-10 flex flex-col">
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
    </Card>
  )
}
