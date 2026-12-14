"use client"

import { ChevronsUpDown, Keyboard, LogOut, Sun, User } from "lucide-react"

import { profile, profileInitials } from "@/data/profile"
import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import { getVaultUsage } from "@/util/vault"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const ProfileMenu = () => {
  const { used, cap, usedPercent } = getVaultUsage(useListedResumeCount())

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group/profile flex w-full items-center justify-between rounded-xl border border-neutral-200/60 bg-neutral-50/70 p-2 text-left transition-all hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-emerald-400/40 group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-1.5">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
            {profileInitials}
          </span>
          <span className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
            <span className="flex items-center gap-1.5">
              <span className="truncate text-xs font-semibold text-foreground">
                {profile.fullName}
              </span>
              <span className="rounded border border-emerald-200/50 bg-emerald-50 px-1.5 font-mono text-[9px] font-medium text-emerald-700">
                Free
              </span>
            </span>
            <span className="truncate font-mono text-[11px] text-neutral-400">
              {profile.email}
            </span>
          </span>
        </span>
        <span className="flex items-center rounded-lg p-1 text-neutral-400 transition-colors group-hover/profile:text-foreground group-data-[collapsible=icon]:hidden">
          <ChevronsUpDown
            size={14}
            className="shrink-0"
            style={{ width: 14, height: 14 }}
          />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="start"
        sideOffset={8}
        className="w-64 rounded-2xl border border-neutral-200/90 p-2 shadow-card-hover ring-0"
      >
        <div className="mb-1.5 flex flex-col gap-2 rounded-xl border border-neutral-100 bg-neutral-50/70 p-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
              {profileInitials}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="flex items-center gap-1.5">
                <span className="truncate text-xs font-bold text-foreground">
                  {profile.fullName}
                </span>
                <span className="rounded border border-emerald-200/60 bg-emerald-50 px-1.5 font-mono text-[9px] font-semibold text-emerald-700">
                  Free Tier
                </span>
              </span>
              <span className="truncate font-mono text-[11px] text-neutral-400">
                {profile.email}
              </span>
            </span>
          </div>
          <div className="flex flex-col gap-1 border-t border-neutral-200/60 pt-2">
            <span className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-neutral-500">Vault Storage</span>
              <span className="font-medium text-foreground">
                {used} / {cap} used
              </span>
            </span>
            <span className="h-1 w-full overflow-hidden rounded-full bg-neutral-200">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-emerald-500 to-brand"
                style={{ width: `${usedPercent}%` }}
              />
            </span>
          </div>
        </div>
        <DropdownMenuItem
          className="rounded-xl px-3 py-2 text-xs font-medium"
          render={<a href="/account" />}
        >
          <User className="text-neutral-400" />
          Account & Profile
        </DropdownMenuItem>
        <DropdownMenuItem className="justify-between rounded-xl px-3 py-2 text-xs font-medium">
          <span className="flex items-center gap-2.5">
            <Keyboard className="size-4 text-neutral-400" />
            Shortcuts
          </span>
          <kbd className="rounded border border-neutral-200 bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">
            ⌘/
          </kbd>
        </DropdownMenuItem>
        <DropdownMenuItem className="justify-between rounded-xl px-3 py-2 text-xs font-medium">
          <span className="flex items-center gap-2.5">
            <Sun className="size-4 text-neutral-400" />
            Theme
          </span>
          <span className="rounded border border-emerald-200/60 bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
            Light
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1 bg-neutral-100" />
        <DropdownMenuItem
          variant="destructive"
          className="rounded-xl px-3 py-2 text-xs font-medium"
        >
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
