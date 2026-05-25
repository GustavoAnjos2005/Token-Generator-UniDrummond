import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const url = request.nextUrl.clone();

  // 1. UUID for normal users
  let userId = request.cookies.get('userId')?.value;
  if (!userId) {
    // Generate UUID if not present
    userId = crypto.randomUUID();
    // Set cookie for 1 year
    response.cookies.set('userId', userId, {
      maxAge: 60 * 60 * 24 * 365,
      path: '/',
      sameSite: 'lax',
      httpOnly: true,
    });
  }

  // 2. Admin Route Protection
  const isAdminRoute = url.pathname.startsWith('/admin') && !url.pathname.startsWith('/admin/login');
  const isAdminApiRoute = url.pathname.startsWith('/api/admin') && !url.pathname.startsWith('/api/admin/login');

  if (isAdminRoute || isAdminApiRoute) {
    const adminToken = request.cookies.get('admin_token')?.value;

    if (!adminToken) {
      if (isAdminApiRoute) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }

  return response;
}

// Config to run middleware only on relevant paths, ignoring static files and images
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (if any)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
