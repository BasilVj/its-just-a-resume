import { escapeBlock, escapeLatex, hrefTarget } from "@/lib/latex/escape"
import type {
  ResumeDocument,
  ResumeProject,
  ResumeTemplate,
} from "@/lib/latex/resumeDocument"
import type {
  GuidedCustomSection,
  GuidedEducation,
  GuidedExperience,
  GuidedSkillCategory,
} from "@/types/guidedResume"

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

const ENTRY_MACROS = String.raw`
\newcommand{\resumeSkill}[2]{%
\item \if\relax\detokenize{#1}\relax\else\textbf{#1:} \fi#2}
\newcommand{\resumeRole}[6]{%
\noindent \textbf{\large #1}%
\if\relax\detokenize{#4#5}\relax\else
\ \hfill\ %
\if\relax\detokenize{#4}\relax\else#4\fi
\if\relax\detokenize{#4}\relax\else\if\relax\detokenize{#5}\relax\else -- \fi\fi
\if\relax\detokenize{#5}\relax\else\textit{#5}\fi
\fi
\\%
\if\relax\detokenize{#2#3}\relax\else
#2%
\if\relax\detokenize{#2}\relax\else\if\relax\detokenize{#3}\relax\else, \fi\fi
#3%
\fi
\if\relax\detokenize{#6}\relax\else
\begin{itemize}[left=0pt]
#6\end{itemize}%
\fi}
\newcommand{\resumeProject}[5]{%
\noindent \if\relax\detokenize{#1}\relax\else\textbf{#1}\fi
\if\relax\detokenize{#2}\relax\else
\ \hfill\ \href{#2}{\small #3}%
\fi
\if\relax\detokenize{#4#5}\relax\else
\begin{itemize}[left=0pt]
#5\if\relax\detokenize{#4}\relax\else
\item Technologies Used: #4\fi
\end{itemize}%
\fi}
\newcommand{\resumeEdu}[5]{%
\if\relax\detokenize{#1}\relax\else\noindent \textbf{#1}\fi
\if\relax\detokenize{#2}\relax\else
\if\relax\detokenize{#1}\relax\else\ \fi
\hfill #2\fi
\if\relax\detokenize{#1#2}\relax\else\\\fi
\if\relax\detokenize{#3#4#5}\relax\else
\if\relax\detokenize{#1#2}\relax\else\par\fi
#3\if\relax\detokenize{#3}\relax\else\if\relax\detokenize{#4#5}\relax\else \\ \fi\fi
#4\if\relax\detokenize{#4}\relax\else\if\relax\detokenize{#5}\relax\else \\ \fi\fi
#5\fi}
`.trim()

const command = (name: string, value: string) => {
  return `\\newcommand{\\${name}}{${escapeLatex(value)}}`
}

const macro = (name: string, args: string[]) => {
  return `\\${name}${args.map((arg) => `{${arg}}`).join("")}`
}

const bulletArg = (bullets: string[]) => {
  if (bullets.length === 0) return ""
  return `\n${bullets.map((bullet) => `    \\item ${escapeLatex(bullet)}`).join("\n")}\n`
}

const itemize = (items: string[], gap: "\n" | "\n\n") => {
  if (items.length === 0) return ""
  return `\\begin{itemize}[left=0pt]\n${items.join(gap)}\n\\end{itemize}`
}

const section = (title: string, body: string) => {
  return `% ${title}\n\\section*{${title}}\n\n${body}`
}

const joinContactItems = (items: string[]) => {
  return items.join(" \\hspace{1em}\n    ")
}

const contactDetailsLine = (identity: ResumeDocument["identity"]) => {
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
    items.push(`\\faGlobe\\ \\location`)
  }

  return joinContactItems(items)
}

const profileLinksLine = (identity: ResumeDocument["identity"]) => {
  const items: string[] = []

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
  if (identity.portfolio) {
    items.push(
      `\\href{${hrefTarget(identity.portfolio, "https")}}{\\faGlobe\\ Portfolio}`
    )
  }

  return joinContactItems(items)
}

const header = (identity: ResumeDocument["identity"]) => {
  const lines = ["    {\\huge \\textbf{\\fullname}} \\\\"]

  if (identity.headline) {
    lines.push("    \\vspace{4pt}")
    lines.push("    \\textit{\\large \\jobtitle} \\\\")
  }

  const details = contactDetailsLine(identity)
  const links = profileLinksLine(identity)
  if (details || links) {
    lines.push("    \\vspace{2pt}")
  }
  if (details && links) {
    lines.push(`    ${details} \\\\`)
    lines.push("    \\vspace{2pt}")
    lines.push(`    ${links}`)
  } else if (details) {
    lines.push(`    ${details}`)
  } else if (links) {
    lines.push(`    ${links}`)
  }

  return `% Header\n\\begin{center}\n${lines.join("\n")}\n\\end{center}\n\n\\vspace{0cm}`
}

const summarySection = (summary: string) => {
  return section("Professional Summary", escapeBlock(summary))
}

const skillsSection = (skills: GuidedSkillCategory[]) => {
  const items = skills.map((skill) => {
    const tags = skill.tags.map((tag) => escapeLatex(tag)).join(", ")
    return `    ${macro("resumeSkill", [escapeLatex(skill.name), tags])}`
  })

  return section("Skills", itemize(items, "\n\n"))
}

const experienceBlock = (role: GuidedExperience) => {
  const end = role.present ? "present" : escapeLatex(role.end)
  return macro("resumeRole", [
    escapeLatex(role.title),
    escapeLatex(role.company),
    escapeLatex(role.location),
    escapeLatex(role.start),
    end,
    bulletArg(role.bullets),
  ])
}

const experienceSection = (roles: GuidedExperience[]) => {
  return section("Work Experience", roles.map(experienceBlock).join("\n"))
}

const projectBlock = (project: ResumeProject) => {
  const url = project.link ? hrefTarget(project.link, "https") : ""
  const label = url && project.linkLabel ? project.linkLabel : ""
  return macro("resumeProject", [
    escapeLatex(project.name),
    url,
    label,
    escapeLatex(project.stack),
    bulletArg(project.bullets),
  ])
}

const projectsSection = (projects: ResumeProject[]) => {
  return section("Projects", projects.map(projectBlock).join("\n\n"))
}

const educationBlock = (entry: GuidedEducation) => {
  return macro("resumeEdu", [
    escapeLatex(entry.degree),
    escapeLatex(entry.year),
    escapeLatex(entry.institution),
    escapeLatex(entry.honors),
    escapeLatex(entry.highlights),
  ])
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
  if (identity.location) commands.push(command("location", identity.location))
  if (identity.linkedin) commands.push(command("linkedin", identity.linkedin))
  if (identity.github) commands.push(command("github", identity.github))
  if (identity.portfolio) commands.push(command("portfolio", identity.portfolio))
  return commands.join("\n")
}

const renderDefaultResume = (document: ResumeDocument) => {
  const blocks = [header(document.identity)]

  if (document.identity.summary) {
    blocks.push(summarySection(document.identity.summary))
  }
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
% Resume fields
${ENTRY_MACROS}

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
