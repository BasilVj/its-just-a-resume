"use client"

import { useState, type ReactNode } from "react"
import { CircleCheck } from "lucide-react"

import { profile, profileInitials } from "@/data/profile"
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

const cardClass =
  "gap-0 rounded-2xl bg-white py-5 shadow-subtle ring-neutral-200/80 [--card-spacing:--spacing(5)] sm:py-6 sm:[--card-spacing:--spacing(6)]"

const fieldLabelClass = "text-xs font-medium text-neutral-500"

const fieldClass = "h-10 rounded-xl bg-white px-3"

type ProfileDraft = typeof profile

const GitHubIcon = () => {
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

const LinkedInIcon = () => {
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

export const ProfileForm = ({ children }: { children: ReactNode }) => {
  const [saved, setSaved] = useState<ProfileDraft>(profile)
  const [draft, setDraft] = useState<ProfileDraft>(profile)

  const update = (field: keyof ProfileDraft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  return (
    <>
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
              {profileInitials}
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
                  onChange={(event) => update("linkedin", event.target.value)}
                />
              </InputGroup>
            </div>
          </div>
        </CardContent>
      </Card>
      {children}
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
    </>
  )
}
