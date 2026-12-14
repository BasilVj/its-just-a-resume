import { SearchX, X } from "lucide-react"

import { CreateResumeCard } from "@/components/home/CreateResumeCard"
import { ResumeCard } from "@/components/home/ResumeCard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Resume, ResumeFilter } from "@/types/resume"

const gridClass =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 2xl:grid-cols-4"

type ResumeListingProps = {
  resumes: Resume[]
  query: string
  filter: ResumeFilter
  emptyLibrary: boolean
  onClear: () => void
}

export const ResumeListing = ({
  resumes,
  query,
  filter,
  emptyLibrary,
  onClear,
}: ResumeListingProps) => {
  const trimmed = query.trim()

  if (resumes.length === 0) {
    if (emptyLibrary && trimmed === "" && filter === "all") {
      return (
        <div className={gridClass}>
          <CreateResumeCard />
        </div>
      )
    }

    return (
      <Card className="mx-auto my-6 max-w-xl items-center justify-center gap-0 rounded-3xl border border-neutral-200/80 bg-white px-4 py-16 text-center shadow-subtle ring-0">
        <SearchX size={44} className="mb-3 text-neutral-300" />
        <h3 className="mb-1 text-base font-bold text-foreground">
          No resumes found
        </h3>
        <p className="mb-4 max-w-sm text-xs text-neutral-500">
          {trimmed
            ? `No resumes found matching "${trimmed}".`
            : "No resumes match this filter."}
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={onClear}
          className="h-auto gap-1.5 rounded-xl bg-neutral-100 px-4 py-2 text-xs font-semibold hover:bg-neutral-200"
        >
          <X size={15} />
          <span>Clear search</span>
        </Button>
      </Card>
    )
  }

  return (
    <div className={gridClass}>
      {resumes.map((resume) => (
        <ResumeCard key={resume.id} resume={resume} />
      ))}
      {trimmed === "" ? <CreateResumeCard /> : null}
    </div>
  )
}
