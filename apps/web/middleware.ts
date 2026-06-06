import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value

  const { pathname } = request.nextUrl

  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/signup") 
  const isDashboard = pathname.startsWith("/dashboard")

  // CASE 1: user logged in → block login page
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // CASE 2: user NOT logged in → block dashboard
  if (!token && isDashboard) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}