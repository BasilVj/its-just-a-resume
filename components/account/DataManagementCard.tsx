"use client"

import { Download } from "lucide-react"

import { useListedResumeCount } from "@/hooks/useResumeLibrary"
import { getVaultUsage } from "@/util/vault"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const cardClass =
  "gap-0 rounded-2xl bg-white py-5 shadow-subtle ring-neutral-200/80 [--card-spacing:--spacing(5)] sm:py-6 sm:[--card-spacing:--spacing(6)]"

export const DataManagementCard = () => {
  const { used } = getVaultUsage(useListedResumeCount())

  return (
    <Card className={cardClass}>
      <CardHeader className="border-b border-neutral-200/80">
        <CardTitle className="text-base font-semibold text-foreground">
          Data & Account Management
        </CardTitle>
        <CardDescription className="text-xs text-neutral-500">
          Export your source documents or manage account lifecycle.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="flex flex-col gap-4 border-b border-neutral-200/80 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">
              Export All Data
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Download an uncompressed archive (.zip) of all {used} resume
              manuscripts and assets.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="h-9 shrink-0 rounded-full px-4"
          >
            <Download />
            Export Archive
          </Button>
        </div>
        <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-destructive">
              Delete Account
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Permanently remove your account, stored resumes, and cloud data.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="h-9 shrink-0 rounded-full border-destructive/30 px-4 text-destructive hover:bg-destructive/5 hover:text-destructive"
          >
            Delete Account
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
