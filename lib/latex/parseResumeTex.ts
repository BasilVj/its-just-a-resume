import { createId } from "@/lib/guidedResume/draft"
import { unescapeLatex } from "@/lib/latex/escape"
import type {
  GuidedCustomSection,
  GuidedDraft,
  GuidedEducation,
  GuidedExperience,
  GuidedIdentity,
  GuidedProject,
  GuidedSkillCategory,
} from "@/types/guidedResume"

export type ParseResumeTexResult =
  | { ok: true; draft: GuidedDraft }
  | { ok: false }

type PreviousDraft = Pick<GuidedDraft, "step" | "prevStep">

const LONG_ESCAPES = [
  "\\textbackslash{}",
  "\\textasciitilde{}",
  "\\textasciicircum{}",
]

type Group = { value: string; next: number }

const readGroup = (source: string, openIndex: number): Group | null => {
  if (source[openIndex] !== "{") return null
  let index = openIndex + 1
  let value = ""

  while (index < source.length) {
    if (source[index] === "\\") {
      const long = LONG_ESCAPES.find((token) => source.startsWith(token, index))
      if (long) {
        value += long
        index += long.length
        continue
      }
      const next = source[index + 1]
      if (next === "\\" || (next != null && "&%$#_{}".includes(next))) {
        value += source[index] + next
        index += 2
        continue
      }
      value += source[index]
      index += 1
      continue
    }
    if (source[index] === "}") return { value, next: index + 1 }
    value += source[index]
    index += 1
  }

  return null
}

const readMacro = (source: string, name: string) => {
  const at = source.indexOf(`${name}{`)
  if (at < 0) return null
  const group = readGroup(source, at + name.length)
  if (!group) return null
  return { value: unescapeLatex(group.value).trim(), next: group.next }
}

const readArgs = (source: string, name: string, count: number) => {
  const first = readMacro(source, name)
  if (!first) return null
  const args = [first.value]
  let next = first.next
  for (let i = 1; i < count; i++) {
    while (next < source.length && " \n\r\t".includes(source[next])) next += 1
    const group = readGroup(source, next)
    if (!group) return null
    args.push(unescapeLatex(group.value).trim())
    next = group.next
  }
  return { args, next }
}

const readCommand = (tex: string, name: string) => {
  const marker = `\\newcommand{\\${name}}{`
  const at = tex.indexOf(marker)
  if (at < 0) return null
  const group = readGroup(tex, at + marker.length - 1)
  if (!group) return null
  return unescapeLatex(group.value)
}

const stripCommentLines = (text: string) => {
  return text
    .split("\n")
    .filter((line) => !line.trim().startsWith("%"))
    .join("\n")
    .trim()
}

const wrapperOnly = (text: string) => {
  const stripped = text
    .replace(/\\begin\{itemize\}(?:\[left=0pt\])?/g, "")
    .replace(/\\end\{itemize\}/g, "")
  return stripped.trim().length === 0
}

const readEntries = (body: string, name: string, count: number) => {
  const entries: string[][] = []
  let rest = body
  const marker = `${name}{`
  while (rest.includes(marker)) {
    const at = rest.indexOf(marker)
    if (!wrapperOnly(rest.slice(0, at))) return null
    const parsed = readArgs(rest.slice(at), name, count)
    if (!parsed) return null
    entries.push(parsed.args)
    rest = rest.slice(at + parsed.next)
  }
  if (!wrapperOnly(rest)) return null
  return entries
}

const readBullets = (value: string) => {
  if (!value) return []
  if (!value.includes("\\item")) return null
  return value
    .split(/\\item\s+/)
    .slice(1)
    .map((item) => item.trim())
}

const skillFrom = (args: string[]): GuidedSkillCategory => {
  const [name, tags] = args
  return {
    id: createId(),
    name,
    tags: tags ? tags.split(", ") : [],
  }
}

const experienceFrom = (args: string[]): GuidedExperience | null => {
  const [title, company, location, start, end, bullets] = args
  const items = readBullets(bullets)
  if (!items) return null
  const present = end === "present"
  return {
    id: createId(),
    title,
    company,
    location,
    start,
    end: present ? "" : end,
    present,
    bullets: items,
  }
}

const projectFrom = (args: string[]): GuidedProject | null => {
  const [name, link, , stack, bullets] = args
  const items = readBullets(bullets)
  if (!items) return null
  return { id: createId(), name, link, stack, bullets: items }
}

const educationFrom = (args: string[]): GuidedEducation => {
  const [degree, year, institution, honors, highlights] = args
  return { id: createId(), degree, institution, year, honors, highlights }
}

const parseCustom = (title: string, body: string): GuidedCustomSection => {
  return {
    id: createId(),
    title,
    body: body
      .split("\n")
      .map((line) => unescapeLatex(line.trim()))
      .join("\n")
      .trim(),
  }
}

const readList = <T>(
  body: string,
  name: string,
  count: number,
  map: (args: string[]) => T | null
): T[] | null => {
  const entries = readEntries(body, name, count)
  if (!entries) return null
  const items: T[] = []
  for (const args of entries) {
    const item = map(args)
    if (!item) return null
    items.push(item)
  }
  return items
}

type Section = { title: string; content: string }

const splitSections = (body: string): { preamble: string; sections: Section[] } | null => {
  const name = "\\section*"
  const marker = `${name}{`
  const sections: Section[] = []
  let cursor = 0
  let preamble = ""

  while (cursor < body.length) {
    const at = body.indexOf(marker, cursor)
    if (at < 0) break
    if (sections.length === 0) preamble = body.slice(0, at)
    else sections[sections.length - 1].content = body.slice(cursor, at)

    const group = readMacro(body.slice(at), name)
    if (!group) return null
    sections.push({ title: group.value, content: "" })
    cursor = at + group.next
  }

  if (sections.length === 0) preamble = body
  else sections[sections.length - 1].content += body.slice(cursor)

  return { preamble, sections }
}

const readIdentity = (tex: string): GuidedIdentity | null => {
  const fullName = readCommand(tex, "fullname")
  if (fullName == null) return null

  return {
    fullName,
    headline: readCommand(tex, "jobtitle") ?? "",
    email: readCommand(tex, "email") ?? "",
    phone: readCommand(tex, "phone") ?? "",
    location: readCommand(tex, "location") ?? "",
    portfolio: readCommand(tex, "portfolio") ?? "",
    github: readCommand(tex, "github") ?? "",
    linkedin: readCommand(tex, "linkedin") ?? "",
    summary: "",
  }
}

const headerBlock = (preamble: string) => {
  const start = preamble.indexOf("\\begin{center}")
  const end = preamble.indexOf("\\end{center}")
  if (start < 0 || end < 0 || end < start) return null
  const after = preamble
    .slice(end + "\\end{center}".length)
    .replace(/\\vspace\{0cm\}/g, "")
  const before = preamble.slice(0, start)
  if (stripCommentLines(before) || stripCommentLines(after)) return null
  return preamble.slice(start, end + "\\end{center}".length)
}

export const parseResumeTex = (
  tex: string,
  previous: PreviousDraft = { step: 1, prevStep: null }
): ParseResumeTexResult => {
  const docStart = tex.indexOf("\\begin{document}")
  const docEnd = tex.lastIndexOf("\\end{document}")
  if (docStart < 0 || docEnd < docStart) return { ok: false }

  const split = splitSections(tex.slice(docStart + "\\begin{document}".length, docEnd))
  if (!split) return { ok: false }
  if (!headerBlock(split.preamble)) return { ok: false }
  const identity = readIdentity(tex)
  if (!identity) return { ok: false }

  const skills: GuidedSkillCategory[] = []
  const experience: GuidedExperience[] = []
  const projects: GuidedProject[] = []
  const education: GuidedEducation[] = []
  const customSections: GuidedCustomSection[] = []

  for (const section of split.sections) {
    const content = stripCommentLines(section.content)
    if (section.title === "Professional Summary") {
      identity.summary = parseCustom(section.title, content).body
    } else if (section.title === "Skills") {
      const parsed = readList(content, "\\resumeSkill", 2, skillFrom)
      if (!parsed) return { ok: false }
      skills.push(...parsed)
    } else if (section.title === "Work Experience") {
      const parsed = readList(content, "\\resumeRole", 6, experienceFrom)
      if (!parsed) return { ok: false }
      experience.push(...parsed)
    } else if (section.title === "Projects") {
      const parsed = readList(content, "\\resumeProject", 5, projectFrom)
      if (!parsed) return { ok: false }
      projects.push(...parsed)
    } else if (section.title === "Education") {
      const parsed = readList(content, "\\resumeEdu", 5, educationFrom)
      if (!parsed) return { ok: false }
      education.push(...parsed)
    } else {
      customSections.push(parseCustom(section.title, content))
    }
  }

  return {
    ok: true,
    draft: {
      step: previous.step,
      prevStep: previous.prevStep,
      identity,
      experience,
      education,
      skills,
      projects,
      customSections,
    },
  }
}
