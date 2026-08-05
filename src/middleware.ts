import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect Admin Dashboard routes (/admin/dashboard and subroutes)
  if (pathname.startsWith('/admin/dashboard')) {
    const authHeader = req.headers.get('authorization');
    const cookieToken = req.cookies.get('gavran_admin_token')?.value;
    const token = authHeader?.replace('Bearer ', '') || cookieToken;

    if (!token) {
      // Redirect unauthenticated visitors to /admin (Admin Login)
      return NextResponse.redirect(new URL('/admin', req.url));
    }

    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        return NextResponse.redirect(new URL('/admin', req.url));
      }

      const payloadJson = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
      const payload = JSON.parse(payloadJson);

      if (!payload || payload.type !== 'ADMIN') {
        return NextResponse.redirect(new URL('/admin', req.url));
      }

      if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
        return NextResponse.redirect(new URL('/admin', req.url));
      }
    } catch (err) {
      return NextResponse.redirect(new URL('/admin', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/dashboard/:path*'],
};
