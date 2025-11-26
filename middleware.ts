import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { TOKEN_NAME } from '@/lib/auth'

export function middleware(request: NextRequest) {
  const token = request.cookies.get(TOKEN_NAME)?.value
  const { pathname } = request.nextUrl

  // Public paths that don't require authentication
  const isLoginPage = pathname === '/login'
  const isPublicPath = isLoginPage

  // If user has token and tries to access login, redirect to home
  if (isLoginPage && token) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // If user doesn't have token and tries to access protected route, redirect to login
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/login', '/history', '/analytics', '/incident', '/statistics', '/settings']
}
