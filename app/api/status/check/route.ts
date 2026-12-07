import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url")
  if (!url) return NextResponse.json({ ok: false }, { status: 400 })

  try {
    const res = await fetch(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(8000),
      redirect: "follow",
    })
    return NextResponse.json({ ok: res.ok || res.status < 500 })
  } catch {
    return NextResponse.json({ ok: false })
  }
}
