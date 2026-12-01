"use client"

import { useCallback, useMemo, useState } from "react"

import { HomeHeader } from "@/components/home/HomeHeader"
import { ResumeListing } from "@/components/home/ResumeListing"
import { ResumeSearch } from "@/components/home/ResumeSearch"
import { resumes } from "@/data/resumes"
import type { Resume, ResumeFilter, ResumeSort } from "@/types/resume"

function matchesQuery(resume: Resume, query: string) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return true
  return resume.title.toLowerCase().includes(normalized)
}

function matchesFilter(resume: Resume, filter: ResumeFilter) {
  if (filter === "drafts") return resume.badge.tone === "draft"
  if (filter === "starred") return resume.starred
  return true
}

function compareResumes(sort: ResumeSort) {
  return (left: Resume, right: Resume) => {
    if (sort === "title") return left.title.localeCompare(right.title)
    if (sort === "target") return left.target.localeCompare(right.target)
    return right.editedAt - left.editedAt
  }
}

export function HomeScreen() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<ResumeFilter>("all")
  const [sort, setSort] = useState<ResumeSort>("edited")
  const clearQuery = useCallback(() => setQuery(""), [])

  const searched = useMemo(
    () => resumes.filter((resume) => matchesQuery(resume, query)),
    [query]
  )

  const visibleResumes = useMemo(
    () =>
      searched
        .filter((resume) => matchesFilter(resume, filter))
        .sort(compareResumes(sort)),
    [searched, filter, sort]
  )

  const draftCount = searched.filter(
    (resume) => resume.badge.tone === "draft"
  ).length

  return (
    <div className="w-full flex-1 overflow-x-hidden pb-20">
      <section className="mx-auto w-full max-w-7xl px-4 pt-6 pb-6 sm:px-6 sm:pt-8 lg:px-8 lg:pt-10 2xl:max-w-[1600px]">
        <HomeHeader />
        <ResumeSearch
          value={query}
          onChange={setQuery}
          onClear={clearQuery}
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
          allCount={searched.length}
          draftCount={draftCount}
        />
      </section>
      <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 2xl:max-w-[1600px]">
        <ResumeListing
          resumes={visibleResumes}
          query={query}
          onClear={clearQuery}
        />
      </section>
    </div>
  )
}
