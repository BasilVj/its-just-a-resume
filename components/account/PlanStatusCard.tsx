"use client"

import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import { getVaultUsage } from "@/util/vault"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const cardClass =
  "gap-0 rounded-2xl bg-white py-5 shadow-subtle ring-neutral-200/80 [--card-spacing:--spacing(5)] sm:py-6 sm:[--card-spacing:--spacing(6)]"

const progressClass =
  "mt-2 w-full gap-0 [&_[data-slot=progress-indicator]]:bg-gradient-to-r [&_[data-slot=progress-indicator]]:from-emerald-500 [&_[data-slot=progress-indicator]]:to-brand [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-neutral-200"

export const PlanStatusCard = () => {
  const { used, remaining, usedPercent, cap } = getVaultUsage(
    useListedResumeCount()
  )

  return (
    <Card className={cardClass}>
      <CardHeader className="border-b border-neutral-200/80">
        <CardTitle className="text-base font-semibold text-foreground">
          Plan & Vault Status
        </CardTitle>
        <CardDescription className="text-xs text-neutral-500">
          Your current storage usage and subscription plan.
        </CardDescription>
        <CardAction>
          <Badge
            variant="outline"
            className="h-auto rounded-full border-emerald-200/80 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700"
          >
            Free Plan
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="pt-5">
        <div className="flex flex-col gap-4 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-foreground">
                Starter Core — {used} of {cap} resumes used
              </p>
              <span className="shrink-0 text-xs text-neutral-500">
                {usedPercent}% allocated
              </span>
            </div>
            <Progress
              value={usedPercent}
              aria-label="Vault storage used"
              className={progressClass}
            />
            <p className="mt-2 text-xs text-neutral-500">
              {remaining} additional resume slots remaining in your free vault.
            </p>
          </div>
          <Button
            render={<a href="/pricing" />}
            className="h-9 shrink-0 rounded-full bg-brand px-4 text-brand-foreground hover:bg-brand-hover"
          >
            Upgrade to Pro ($5/year)
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
