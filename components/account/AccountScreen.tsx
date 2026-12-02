"use client"

import { useState } from "react"
import { CircleCheck, Download } from "lucide-react"

import { resumes } from "@/data/resumes"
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

const FREE_VAULT_CAP = 10

type ProfileDraft = {
  fullName: string
  email: string
  headline: string
  github: string
  linkedin: string
}

const initialProfile: ProfileDraft = {
  fullName: "Daniel Carter",
  email: "d.carter@mit.edu",
  headline: "Principal Systems Architect",
  github: "github.com/dcarter-infra",
  linkedin: "linkedin.com/in/danielcarter",
}

const cardClass =
  "gap-0 rounded-2xl bg-white py-5 shadow-subtle ring-neutral-200/80 [--card-spacing:--spacing(5)] sm:py-6 sm:[--card-spacing:--spacing(6)]"

const fieldLabelClass = "text-xs font-medium text-neutral-500"

const fieldClass = "h-10 rounded-xl bg-white px-3"

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 text-neutral-400"
      fill="currentColor"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 text-neutral-400"
      fill="currentColor"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  )
}

const progressClass =
  "mt-2 w-full gap-0 [&_[data-slot=progress-indicator]]:bg-gradient-to-r [&_[data-slot=progress-indicator]]:from-emerald-500 [&_[data-slot=progress-indicator]]:to-brand [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-neutral-200"

export function AccountScreen() {
  const [saved, setSaved] = useState(initialProfile)
  const [draft, setDraft] = useState(initialProfile)
  const used = resumes.length
  const remaining = FREE_VAULT_CAP - used
  const usedPercent = Math.round((used / FREE_VAULT_CAP) * 100)

  function update(field: keyof ProfileDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <header className="pb-6">
        <Badge
          variant="ghost"
          className="mb-3 h-auto gap-2 px-0 font-medium text-emerald-700"
        >
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Account & Preferences
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Settings & Account
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Manage your account, profile, and subscription.
        </p>
      </header>
      <Separator className="bg-neutral-200/80" />

      <div className="mt-6 flex flex-col gap-5 sm:mt-8">
        <Card className={cardClass}>
          <CardHeader className="border-b border-neutral-200/80">
            <CardTitle className="text-base font-semibold text-foreground">
              Profile & Identity
            </CardTitle>
            <CardDescription className="text-xs text-neutral-500">
              Used as your default resume author information.
            </CardDescription>
            <CardAction className="text-xs text-neutral-400">
              Autosave ready
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 pt-5">
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-foreground font-mono text-sm font-semibold text-primary-foreground">
                DC
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-foreground">
                  Profile Avatar
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 rounded-lg px-2.5 text-xs"
                  >
                    Change avatar
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 rounded-lg px-2 text-xs text-neutral-500"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="full-name" className={fieldLabelClass}>
                  Full Name
                </Label>
                <Input
                  id="full-name"
                  value={draft.fullName}
                  onChange={(event) => update("fullName", event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="email" className={fieldLabelClass}>
                    Email Address
                  </Label>
                  <Badge
                    variant="outline"
                    className="h-auto gap-1 rounded-full border-emerald-200/80 bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700"
                  >
                    <CircleCheck className="size-3 text-emerald-600" />
                    Verified
                  </Badge>
                </div>
                <Input
                  id="email"
                  type="email"
                  value={draft.email}
                  onChange={(event) => update("email", event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="headline" className={fieldLabelClass}>
                  Target Role / Headline
                </Label>
                <Input
                  id="headline"
                  value={draft.headline}
                  onChange={(event) => update("headline", event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="github" className={fieldLabelClass}>
                  GitHub Profile
                </Label>
                <InputGroup className="h-10 rounded-xl bg-white">
                  <InputGroupAddon>
                    <GitHubIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="github"
                    value={draft.github}
                    onChange={(event) => update("github", event.target.value)}
                  />
                </InputGroup>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="linkedin" className={fieldLabelClass}>
                  LinkedIn Profile
                </Label>
                <InputGroup className="h-10 rounded-xl bg-white">
                  <InputGroupAddon>
                    <LinkedInIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="linkedin"
                    value={draft.linkedin}
                    onChange={(event) =>
                      update("linkedin", event.target.value)
                    }
                  />
                </InputGroup>
              </div>
            </div>
          </CardContent>
        </Card>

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
                    Starter Core — {used} of {FREE_VAULT_CAP} resumes used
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
                  {remaining} additional resume slots remaining in your free
                  vault.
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
                  Permanently remove your account, stored resumes, and cloud
                  data.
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

        <div className="flex items-center justify-end gap-3 pt-2 pb-12">
          <Button
            type="button"
            variant="ghost"
            className="h-10 px-3 text-neutral-600"
            onClick={() => setDraft(saved)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="h-10 rounded-xl px-4"
            onClick={() => setSaved(draft)}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
