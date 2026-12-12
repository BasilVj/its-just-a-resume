"use client"

import { ArrowUpDown, Search, Star } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import type { ResumeFilter, ResumeSort } from "@/types/resume"

const sortLabels: Record<ResumeSort, string> = {
  edited: "Last edited (recent)",
  title: "Title (A-Z)",
  target: "Target Company",
}

type ResumeSearchProps = {
  value: string
  onChange: (value: string) => void
  onClear: () => void
  filter: ResumeFilter
  onFilterChange: (filter: ResumeFilter) => void
  sort: ResumeSort
  onSortChange: (sort: ResumeSort) => void
  allCount: number
  draftCount: number
}

export const ResumeSearch = ({
  value,
  onChange,
  onClear,
  filter,
  onFilterChange,
  sort,
  onSortChange,
  allCount,
  draftCount,
}: ResumeSearchProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        inputRef.current?.focus()
      }

      if (event.key === "Escape" && document.activeElement === inputRef.current) {
        onClear()
        inputRef.current?.blur()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onClear])

  return (
    <div className="@container mt-8">
    <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-neutral-200/80 bg-white p-2.5 shadow-subtle @min-[720px]:flex-row @min-[720px]:items-center">
      <InputGroup className="h-10 w-full min-w-0 rounded-xl border-none bg-neutral-50/70 shadow-none has-[[data-slot=input-group-control]:focus-visible]:border-transparent has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-emerald-400/40 @min-[720px]:max-w-md @min-[720px]:flex-1">
        <InputGroupAddon className="pl-3.5 text-neutral-400">
          <Search size={18} />
        </InputGroupAddon>
        <InputGroupInput
          ref={inputRef}
          id="vaultSearch"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search by title..."
          aria-label="Search resumes by title"
          className="h-10 text-sm placeholder:text-neutral-400"
        />
        <InputGroupAddon align="inline-end" className="pr-3">
          <Kbd className="h-auto rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-normal text-neutral-400 shadow-xs">
            ⌘K
          </Kbd>
        </InputGroupAddon>
      </InputGroup>

      <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-2 @min-[720px]:ml-auto">
        <FilterPill
          active={filter === "all"}
          onClick={() => onFilterChange("all")}
        >
          All ({allCount})
        </FilterPill>
        <FilterPill
          active={filter === "drafts"}
          onClick={() => onFilterChange("drafts")}
        >
          Drafts ({draftCount})
        </FilterPill>
        <FilterPill
          active={filter === "starred"}
          onClick={() => onFilterChange("starred")}
        >
          <Star size={12} className="text-amber-500" />
          <span>Starred</span>
        </FilterPill>
        <div className="flex items-center gap-2 border-l border-neutral-200/60 pl-2">
          <ArrowUpDown size={17} className="text-neutral-400" />
          <Select
            value={sort}
            onValueChange={(next) => {
              if (next) onSortChange(next)
            }}
          >
            <SelectTrigger
              aria-label="Sort resumes"
              className="h-auto gap-1 border-none bg-transparent px-1 py-1.5 text-xs font-medium text-neutral-700 shadow-none focus-visible:ring-0"
            >
              <SelectValue>{sortLabels[sort]}</SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="edited">Last edited (recent)</SelectItem>
              <SelectItem value="title">Title (A-Z)</SelectItem>
              <SelectItem value="target">Target Company</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
    </div>
  )
}

const FilterPill = ({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) => {
  return (
    <Button
      type="button"
      variant={active ? "default" : "ghost"}
      onClick={onClick}
      className={cn(
        "h-auto shrink-0 rounded-xl px-3.5 py-1.5 text-xs whitespace-nowrap",
        active
          ? "bg-primary font-semibold text-primary-foreground shadow-xs hover:bg-primary"
          : "font-medium text-neutral-600 hover:bg-neutral-100 hover:text-foreground"
      )}
    >
      {children}
    </Button>
  )
}
