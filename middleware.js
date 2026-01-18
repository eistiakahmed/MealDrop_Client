import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const userRole = request.cookies.get('role')?.value;
  const { pathname } = request.nextUrl;

  // Auth routes - redirect if already logged in
  if (pathname.startsWith('/login') || pathname.startsWith('/register')) {
    if (token) {
      return NextResponse.redirect(new URL(`/${userRole}`, request.url));
    }
  }

  // Protected dashboard routes
  if (pathname.startsWith('/user') || pathname.startsWith('/hotel') || 
      pathname.startsWith('/rider') || pathname.startsWith('/admin')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Role-based access
    const role = pathname.split('/')[1];
    if (userRole !== role) {
      return NextResponse.redirect(new URL(`/${userRole}`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/user/:path*', '/hotel/:path*', '/rider/:path*', '/admin/:path*', '/login', '/register']
};
