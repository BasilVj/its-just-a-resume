export type CompileTexSuccess = {
  ok: true
  pdf: Uint8Array
  log: string
}

export type CompileTexFailure = {
  ok: false
  message: string
  log: string
}

export type CompileTexResult = CompileTexSuccess | CompileTexFailure
