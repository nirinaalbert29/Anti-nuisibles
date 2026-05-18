import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!pathname.startsWith('/admin')) return NextResponse.next()
  if (pathname === '/admin/login') return NextResponse.next()

  const session = request.cookies.get('admin-session')
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminPassword) return NextResponse.redirect(new URL('/admin/login', request.url))

  // Verify the session cookie matches the expected value
  const expected = btoa(`${adminPassword}:authenticated`)
  if (!session || session.value !== expected) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
