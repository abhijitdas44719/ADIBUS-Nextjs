import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protected routes
  const protectedRoutes = {
    admin: '/admin',
    operator: '/operator'
  }

  // Check if accessing protected routes
  if (pathname.startsWith(protectedRoutes.admin)) {
    const adminToken = request.cookies.get('admin-token')
    if (!adminToken) {
      return NextResponse.redirect(new URL('/auth/admin-signin', request.url))
    }
  }

  if (pathname.startsWith(protectedRoutes.operator)) {
    const operatorToken = request.cookies.get('operator-token')
    if (!operatorToken) {
      return NextResponse.redirect(new URL('/operator/signin', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/operator/:path*']
}