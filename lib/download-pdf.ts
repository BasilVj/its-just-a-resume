export const downloadPdf = (pdf: Uint8Array, filename = "resume.pdf") => {
  const copy = new Uint8Array(pdf.byteLength)
  copy.set(pdf)
  const blob = new Blob([copy.buffer], { type: "application/pdf" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
