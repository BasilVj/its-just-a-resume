"use client"

import { FolderOpen } from "lucide-react"

import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import { getVaultUsage } from "@/util/vault"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const progressClass =
  "w-full min-w-0 flex-1 gap-0 sm:w-36 sm:flex-none [&_[data-slot=progress-indicator]]:bg-gradient-to-r [&_[data-slot=progress-indicator]]:from-emerald-500 [&_[data-slot=progress-indicator]]:to-brand [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:rounded-full [&_[data-slot=progress-track]]:bg-neutral-100"

export const VaultQuotaCard = () => {
  const { used, remaining, usedPercent, cap } = getVaultUsage(
    useListedResumeCount()
  )

  return (
    <Card className="flex-col items-stretch gap-4 rounded-2xl px-4 py-4 shadow-subtle ring-neutral-200/80 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-5">
      <div className="flex min-w-0 items-center gap-3.5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-foreground">
          <FolderOpen className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col">
          <CardTitle className="text-sm font-semibold text-foreground">
            Current Vault: {used} of {cap} slots used
          </CardTitle>
          <CardDescription className="text-xs text-neutral-500">
            {remaining} free resume slots remaining in your active personal
            quota
          </CardDescription>
        </div>
      </div>
      <div className="flex w-full shrink-0 items-center gap-4 sm:w-60">
        <Progress
          value={usedPercent}
          aria-label="Vault storage used"
          className={progressClass}
        />
        <Badge
          variant="outline"
          className="h-auto shrink-0 rounded-full border-emerald-200/60 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold whitespace-nowrap text-emerald-700"
        >
          {usedPercent}% used
        </Badge>
      </div>
    </Card>
  )
}
