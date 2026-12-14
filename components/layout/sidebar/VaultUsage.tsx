"use client"

import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import { getVaultUsage } from "@/util/vault"

export const VaultUsage = () => {
  const { used, cap, usedPercent } = getVaultUsage(useListedResumeCount())

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-neutral-200/70 bg-neutral-50/80 p-3.5 group-data-[collapsible=icon]:hidden">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
          <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
          Free Vault
        </span>
        <span className="font-mono text-[11px] font-medium text-neutral-500">
          {used} of {cap} used
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-brand"
          style={{ width: `${usedPercent}%` }}
        />
      </div>
      <div className="flex items-center justify-between pt-0.5">
        <span className="text-[11px] text-neutral-500">
          Zero alignment tragedies.
        </span>
        <a
          href="/pricing"
          className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-800"
        >
          Unlimited $5/yr →
        </a>
      </div>
    </div>
  )
}
