import { NextRequest, NextResponse } from "next/server"
import { TEXLIVE_MAX_BYTES, texliveUpstreamUrl } from "@/lib/texlive-proxy"

const assetHeaders = (status: number, filename: string): Headers => {
  const headers = new Headers()
  headers.set("Content-Type", "application/octet-stream")
  headers.set("X-Content-Type-Options", "nosniff")
  headers.set("Content-Disposition", `attachment; filename="${filename}"`)
  headers.set(
    "Cache-Control",
    status === 200 ? "public, max-age=86400" : "no-store",
  )
  return headers
}

const upstreamFailure = () => {
  return NextResponse.json(
    { error: "Upstream fetch failed" },
    {
      status: 502,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  )
}

const rejected = () => {
  return new NextResponse(null, {
    status: 404,
    headers: {
      "Content-Type": "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    },
  })
}

const readCapped = async (
  body: ReadableStream<Uint8Array>,
): Promise<Uint8Array | null> => {
  const reader = body.getReader()
  const chunks: Uint8Array[] = []
  let received = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      received += value.byteLength
      if (received > TEXLIVE_MAX_BYTES) {
        await reader.cancel()
        return null
      }
      chunks.push(value)
    }
  } catch {
    await reader.cancel().catch(() => undefined)
    throw new Error("Upstream read failed")
  }

  const bytes = new Uint8Array(received)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  return bytes
}

const proxyRequest = async (
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) => {
  const { path } = await context.params
  if (req.nextUrl.search !== "") return rejected()
  const url = texliveUpstreamUrl(path)
  if (!url) return rejected()

  const filename = path[path.length - 1]

  try {
    const upstream = await fetch(url, {
      method: req.method === "HEAD" ? "HEAD" : "GET",
      redirect: "manual",
      cache: "no-store",
      headers: { Accept: "application/octet-stream" },
    })

    if (upstream.status >= 300 && upstream.status < 400) {
      await upstream.body?.cancel()
      return upstreamFailure()
    }

    if (upstream.status !== 200) {
      await upstream.body?.cancel()
      return new NextResponse(null, {
        status: upstream.status,
        headers: assetHeaders(upstream.status, filename),
      })
    }

    const declaredLength = upstream.headers.get("content-length")
    if (declaredLength !== null) {
      const length = Number(declaredLength)
      if (!Number.isFinite(length) || length < 0 || length > TEXLIVE_MAX_BYTES) {
        await upstream.body?.cancel()
        return new NextResponse(null, {
          status: 413,
          headers: assetHeaders(413, filename),
        })
      }
    }

    if (req.method === "HEAD") {
      await upstream.body?.cancel()
      return new NextResponse(null, {
        status: 200,
        headers: assetHeaders(200, filename),
      })
    }

    if (!upstream.body) {
      return new NextResponse(null, {
        status: 200,
        headers: assetHeaders(200, filename),
      })
    }

    const bytes = await readCapped(upstream.body)
    if (!bytes) {
      return new NextResponse(null, {
        status: 413,
        headers: assetHeaders(413, filename),
      })
    }

    return new NextResponse(new Blob([bytes as BlobPart]), {
      status: 200,
      headers: assetHeaders(200, filename),
    })
  } catch {
    return upstreamFailure()
  }
}

export const GET = proxyRequest
export const HEAD = proxyRequest
