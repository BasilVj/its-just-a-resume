const UPSTREAM_ORIGIN = "https://texlive.corca.ai"
const SNAPSHOT_ID = "2025-2e1df8aa17d29d66"
const SNAPSHOT_ROOT = `/snapshots/${SNAPSHOT_ID}/2025/`

export const TEXLIVE_MAX_BYTES = 32 * 1024 * 1024

const FILENAME = /^[A-Za-z0-9][A-Za-z0-9._+-]{0,127}$/
const BLOOM_FILES = new Set(["bloom-filter.bin", "bloom-filter.v2.bin"])

const isSafeFilename = (filename: string): boolean => {
  if (!FILENAME.test(filename)) return false
  if (filename.includes("..")) return false
  if (filename.includes("%") || filename.includes("\\") || filename.includes("/")) {
    return false
  }
  return true
}

export const texliveUpstreamUrl = (segments: string[]): URL | null => {
  let expectedPath: string
  if (segments.length === 1 && BLOOM_FILES.has(segments[0])) {
    expectedPath = `${SNAPSHOT_ROOT}${segments[0]}`
  } else if (segments.length === 3) {
    const [root, format, filename] = segments
    if (root !== "pdftex") return null
    if (!/^[0-9]{1,4}$/.test(format)) return null
    if (!isSafeFilename(filename)) return null
    expectedPath = `${SNAPSHOT_ROOT}pdftex/${format}/${filename}`
  } else {
    return null
  }
  const url = new URL(expectedPath, UPSTREAM_ORIGIN)
  if (url.origin !== UPSTREAM_ORIGIN) return null
  if (url.username !== "" || url.password !== "") return null
  if (url.search !== "" || url.hash !== "") return null
  if (url.pathname !== expectedPath) return null
  if (!url.pathname.startsWith(SNAPSHOT_ROOT)) return null
  return url
}
