import type { CompileTexResult } from "@/types/compiler"

export const STARTER_TEX = String.raw`\documentclass{article}
\begin{document}
Start editing here!
\end{document}`

const failureMessage = (errors: { severity: string; message: string }[]) => {
  const error = errors.find((item) => item.severity === "error") ?? errors[0]
  return error?.message || "Compile failed"
}

export const compileTex = async (source: string): Promise<CompileTexResult> => {
  const { WasmTexCompiler } = await import("wasmtex/headless")
  const compiler = new WasmTexCompiler({
    assetBaseUrl: "/",
    texliveVersion: "2025",
    texliveUrl: `${window.location.origin}/api/texlive`,
    persistentCache: true,
    engine: "pdflatex",
    files: {
      "main.tex": source,
    },
  })

  try {
    await compiler.init()
    const result = await compiler.compile()
    if (result.success && result.pdf) {
      return {
        ok: true,
        pdf: new Uint8Array(result.pdf),
        log: result.log ?? "",
      }
    }
    return {
      ok: false,
      message: failureMessage(result.errors),
      log: result.log ?? "",
    }
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Compile error",
      log: "",
    }
  } finally {
    compiler.dispose()
  }
}
