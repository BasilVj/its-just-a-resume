const SCHEME = /^[a-z][a-z\d+.-]*:/i

export const escapeLatex = (value: string) => {
  return value
    .replace(/\\/g, "\u0000")
    .replace(/[&%$#_{}]/g, "\\$&")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}")
    .replace(/\u0000/g, "\\textbackslash{}")
}

export const unescapeLatex = (value: string) => {
  return value
    .replace(/\\textbackslash\{\}/g, "\u0000")
    .replace(/\\textasciitilde\{\}/g, "~")
    .replace(/\\textasciicircum\{\}/g, "^")
    .replace(/\\([&%$#_{}])/g, "$1")
    .replace(/\\\\/g, "\\")
    .replace(/\u0000/g, "\\")
}

export const escapeBlock = (value: string) => {
  return value
    .split("\n")
    .map((line) => escapeLatex(line.trim()))
    .join("\n")
}

export const escapeUrl = (value: string) => {
  return value.replace(/[%#\\{}]/g, (char) => `\\${char}`)
}

export const hrefTarget = (value: string, scheme: "https" | "mailto" | "tel") => {
  const trimmed = value.trim()
  if (SCHEME.test(trimmed)) return escapeUrl(trimmed)
  const prefix = scheme === "https" ? "https://" : `${scheme}:`
  return escapeUrl(`${prefix}${trimmed}`)
}
