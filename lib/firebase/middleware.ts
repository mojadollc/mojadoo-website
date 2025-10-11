import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  // Simplified middleware - just pass through for now
  // TODO: Implement proper Firebase token verification when needed
  return NextResponse.next()
}