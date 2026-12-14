"use client"

import { useRouter } from "next/navigation"
import {
  Check,
  Copy,
  Download,
  GraduationCap,
  MoreHorizontal,
  Pencil,
  PencilLine,
  Star,
  Trash2,
} from "lucide-react"

import { ResumePdfThumb } from "@/components/home/ResumePdfThumb"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { loadResume, saveResume } from "@/lib/resumeLibrary/storage"
import type { Resume, ResumeBadgeTone } from "@/types/resume"

const badgeClass: Record<ResumeBadgeTone, string> = {
  ready: "border-emerald-200/60 bg-emerald-50 text-emerald-800",
  neutral: "border-neutral-200 bg-neutral-100 text-neutral-700",
  draft: "border-amber-200/60 bg-amber-50 text-amber-800",
}

const editedDotClass: Record<ResumeBadgeTone, string> = {
  ready: "bg-emerald-500",
  neutral: "bg-neutral-400",
  draft: "bg-amber-400",
}

const BadgeIcon = ({ tone }: { tone: ResumeBadgeTone }) => {
  if (tone === "ready") {
    return <Check size={13} className="text-emerald-600" />
  }

  if (tone === "neutral") {
    return <GraduationCap size={13} className="text-neutral-500" />
  }

  return <span className="size-1.5 rounded-full bg-amber-500" />
}

export const ResumeCard = ({ resume }: { resume: Resume }) => {
  const router = useRouter()

  return (
    <Card className="group justify-between gap-0 rounded-3xl border border-neutral-200/80 bg-white py-0 shadow-card ring-0 transition-all duration-200 hover:border-neutral-300 hover:shadow-card-hover">
      <CardHeader className="flex flex-row items-start justify-between gap-3 p-5 pb-3">
        <div className="flex min-w-0 flex-col">
          <div className="mb-1 flex items-center gap-2">
            <Badge
              variant="outline"
              className={`h-auto gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${badgeClass[resume.badge.tone]}`}
            >
              <BadgeIcon tone={resume.badge.tone} />
              {resume.badge.label}
            </Badge>
          </div>
          <CardTitle className="text-base font-bold text-foreground transition-colors group-hover:text-emerald-800">
            {resume.title}
          </CardTitle>
          <CardDescription className="mt-0.5 text-xs text-neutral-500">
            {resume.target}
          </CardDescription>
        </div>
        <CardAction className="static">
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Resume actions"
              className="flex size-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
            >
              <MoreHorizontal size={18} />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={4}
              className="w-44 rounded-2xl border border-neutral-200 py-1.5 text-xs font-medium shadow-card ring-0"
            >
              <DropdownMenuItem className="gap-2 rounded-none px-3.5 py-2 text-xs text-neutral-700 focus:bg-neutral-50">
                <Copy size={16} className="text-neutral-400" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 rounded-none px-3.5 py-2 text-xs text-neutral-700 focus:bg-neutral-50">
                <PencilLine size={16} className="text-neutral-400" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1 bg-neutral-100" />
              <DropdownMenuItem className="gap-2 rounded-none px-3.5 py-2 text-xs text-rose-600 focus:bg-rose-50 focus:text-rose-600">
                <Trash2 size={16} />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <ResumePdfThumb source={resume.tex} />

      <CardFooter className="flex-col items-stretch gap-3 border-0 bg-transparent p-5 pt-4">
        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span className="flex items-center gap-1.5">
            <span
              className={`size-1.5 rounded-full ${editedDotClass[resume.editedTone]}`}
            />
            {resume.editedLabel}
          </span>
          <button
            type="button"
            aria-pressed={resume.starred}
            aria-label={resume.starred ? "Unstar resume" : "Star resume"}
            onClick={() => {
              const saved = loadResume(resume.id)
              if (!saved) return
              saveResume({ ...saved, starred: !saved.starred })
            }}
            className="flex size-6 items-center justify-center rounded-md text-neutral-300 transition-colors hover:bg-neutral-100 hover:text-amber-500"
          >
            <Star
              size={14}
              fill={resume.starred ? "currentColor" : "none"}
              className={resume.starred ? "text-amber-500" : undefined}
            />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={() => router.push(`/preview?id=${resume.id}`)}
            className="h-auto flex-1 gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shadow-sm hover:scale-[1.01] hover:bg-zinc-800 active:scale-[0.99]"
          >
            <Pencil size={15} />
            <span>Edit Resume →</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            title="Download clean PDF"
            className="h-auto gap-1 rounded-xl border-neutral-200/90 bg-white px-3 py-2 text-xs font-semibold shadow-subtle hover:bg-neutral-100"
          >
            <Download size={15} className="text-neutral-500" />
            <span>PDF</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
