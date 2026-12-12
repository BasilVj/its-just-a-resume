import { escapeBlock, escapeLatex, hrefTarget } from "@/lib/latex/escape"
import type {
  ResumeDocument,
  ResumeProject,
  ResumeTemplate,
} from "@/lib/latex/resume-document"
import type {
  GuidedCustomSection,
  GuidedEducation,
  GuidedExperience,
  GuidedSkillCategory,
} from "@/types/guided-resume"

const PREAMBLE = String.raw`\documentclass[a4paper,10pt]{article}

\usepackage[utf8]{inputenc}
\usepackage[scale=0.85]{geometry}
\usepackage{hyperref}
\usepackage{enumitem}
\usepackage{titlesec}
\usepackage{parskip}
\usepackage{xcolor}
\usepackage{Archivo}
\usepackage[T1]{fontenc}
\usepackage{setspace}
\usepackage{fontawesome5}

\pagestyle{empty}

\titleformat{\section}[block]
{\normalfont\Large\bfseries}{\thesection}{1em}{}

\titlespacing*{\section}{0pt}{10pt}{5pt}

\onehalfspacing

% Adjust margins and page settings
\geometry{
    top=0.4in,
    bottom=0.3in,
    left=0.8in,
    right=0.8in
}

% Set section and subsection formatting
\titleformat{\section}[block]
{\normalfont\Large\bfseries}{\thesection}{1em}{}

\titleformat{\subsection}[runin]
{\normalfont\large\bfseries}{\thesubsection}{1em}{}

% Color settings
\definecolor{mycolor}{RGB}{34, 34, 255}
`

const command = (name: string, value: string) => {
  return `\\newcommand{\\${name}}{${escapeLatex(value)}}`
}

const itemize = (items: string[], gap: "\n" | "\n\n") => {
  if (items.length === 0) return ""
  return `\\begin{itemize}[left=0pt]\n${items.join(gap)}\n\\end{itemize}`
}

const section = (title: string, body: string) => {
  return `% ${title}\n\\section*{${title}}\n\n${body}`
}

const contactLine = (identity: ResumeDocument["identity"]) => {
  const items: string[] = []

  if (identity.email) {
    items.push(
      `\\href{${hrefTarget(identity.email, "mailto")}}{\\faEnvelope\\ \\email}`
    )
  }
  if (identity.phone) {
    items.push(
      `\\href{${hrefTarget(identity.phone, "tel")}}{\\faPhone\\ \\phone}`
    )
  }
  if (identity.location) {
    items.push(escapeLatex(identity.location))
  }
  if (identity.linkedin) {
    items.push(
      `\\href{${hrefTarget(identity.linkedin, "https")}}{\\faLinkedin\\ LinkedIn}`
    )
  }
  if (identity.github) {
    items.push(
      `\\href{${hrefTarget(identity.github, "https")}}{\\faGithub\\ GitHub}`
    )
  }

  return items.join(" \\hspace{1em}\n    ")
}

const header = (identity: ResumeDocument["identity"]) => {
  const lines = ["    {\\huge \\textbf{\\fullname}} \\\\"]

  if (identity.headline) {
    lines.push("    \\vspace{4pt}")
    lines.push("    \\textit{\\large \\jobtitle} \\\\")
  }
  const contact = contactLine(identity)
  if (contact) {
    lines.push("    \\vspace{2pt}")
    lines.push(`    ${contact}`)
  }

  return `% Header\n\\begin{center}\n${lines.join("\n")}\n\\end{center}\n\n\\vspace{0cm}`
}

const skillsSection = (skills: GuidedSkillCategory[]) => {
  const items = skills.map((skill) => {
    const tags = skill.tags.map((tag) => escapeLatex(tag)).join(", ")
    const label = skill.name ? `\\textbf{${escapeLatex(skill.name)}:}` : ""
    const text = [label, tags].filter(Boolean).join(" ")
    return `    \\item ${text}`
  })

  return section("Skills", itemize(items, "\n\n"))
}

const formatDates = (start: string, end: string, present: boolean) => {
  const ending = present ? "present" : end
  if (!start && !ending) return ""
  if (start && ending) {
    const endText = present ? "present" : escapeLatex(end)
    return `${escapeLatex(start)} -- \\textit{${endText}}`
  }
  if (start) return escapeLatex(start)
  return `\\textit{${present ? "present" : escapeLatex(end)}}`
}

const experienceBlock = (role: GuidedExperience) => {
  const dates = formatDates(role.start, role.end, role.present)
  const title = `\\textbf{\\large ${escapeLatex(role.title)}}`
  const heading = dates
    ? `\\noindent ${title} \\hfill ${dates} \\\\`
    : `\\noindent ${title} \\\\`
  const place = [role.company, role.location]
    .filter(Boolean)
    .map((part) => escapeLatex(part))
    .join(", ")
  const bullets = itemize(
    role.bullets.map((bullet) => `    \\item ${escapeLatex(bullet)}`),
    "\n"
  )

  return [heading, place, bullets].filter(Boolean).join("\n")
}

const experienceSection = (roles: GuidedExperience[]) => {
  return section("Work Experience", roles.map(experienceBlock).join("\n"))
}

const projectBlock = (project: ResumeProject) => {
  const name = project.name ? `\\textbf{${escapeLatex(project.name)}}` : ""
  const link =
    project.link && project.linkLabel
      ? `\\href{${hrefTarget(project.link, "https")}}{\\small ${project.linkLabel}}`
      : ""
  const heading = [
    `\\noindent ${name}`.trimEnd(),
    link ? `\\hfill\n${link}` : "",
  ]
    .filter(Boolean)
    .join("\n")

  const items: string[] = []
  if (project.description) {
    items.push(
      `    \\item ${escapeBlock(project.description).replace(/\n\n+/g, "\n")}`
    )
  }
  if (project.stack) {
    items.push(`    \\item Technologies Used: ${escapeLatex(project.stack)}`)
  }

  return [heading, itemize(items, "\n\n")].filter(Boolean).join("\n\n")
}

const projectsSection = (projects: ResumeProject[]) => {
  return section("Projects", projects.map(projectBlock).join("\n\n"))
}

const educationBlock = (entry: GuidedEducation) => {
  const degree = escapeLatex(entry.degree)
  const year = escapeLatex(entry.year)
  const details = [entry.institution, entry.honors, entry.highlights]
    .filter(Boolean)
    .map((line) => escapeLatex(line))

  const lines: string[] = []
  if (degree && year) {
    lines.push(`\\noindent \\textbf{${degree}}\n\\hfill ${year} \\\\`)
  } else if (degree) {
    lines.push(`\\noindent \\textbf{${degree}} \\\\`)
  } else if (year) {
    lines.push(`\\hfill ${year} \\\\`)
  }
  if (details.length > 0) lines.push(details.join(" \\\\\n"))

  return lines.join("\n\n")
}

const educationSection = (entries: GuidedEducation[]) => {
  return section("Education", entries.map(educationBlock).join("\n\n"))
}

const customSection = (entry: GuidedCustomSection) => {
  const parts: string[] = []
  if (entry.title) {
    parts.push(
      `% ${entry.title.replace(/%/g, "")}\n\\section*{${escapeLatex(entry.title)}}`
    )
  }
  if (entry.body) parts.push(escapeBlock(entry.body))
  return parts.join("\n\n")
}

const personalCommands = (identity: ResumeDocument["identity"]) => {
  const commands = [command("fullname", identity.fullName)]
  if (identity.headline) commands.push(command("jobtitle", identity.headline))
  if (identity.email) commands.push(command("email", identity.email))
  if (identity.phone) commands.push(command("phone", identity.phone))
  if (identity.linkedin) commands.push(command("linkedin", identity.linkedin))
  if (identity.github) commands.push(command("github", identity.github))
  return commands.join("\n")
}

const renderDefaultResume = (document: ResumeDocument) => {
  const blocks = [header(document.identity)]

  if (document.skills.length > 0) blocks.push(skillsSection(document.skills))
  if (document.experience.length > 0) {
    blocks.push(experienceSection(document.experience))
  }
  if (document.projects.length > 0) blocks.push(projectsSection(document.projects))
  if (document.education.length > 0) {
    blocks.push(educationSection(document.education))
  }
  for (const entry of document.customSections) blocks.push(customSection(entry))

  return `${PREAMBLE}
% Personal information
${personalCommands(document.identity)}

\\hypersetup{
    pdfborder={0 0 0},
}

\\begin{document}

${blocks.join("\n\n")}

\\end{document}
`
}

export const defaultResumeTemplate: ResumeTemplate = {
  id: "default",
  render: renderDefaultResume,
}
