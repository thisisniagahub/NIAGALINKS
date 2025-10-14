import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export default async function middleware(req) {
  // Get the pathname of the request (e.g. /, /admin)
  const path = req.nextUrl.pathname;

  // List of all protected routes
  const protectedPaths = [
    '/admin',
    '/admin/customize',
    '/admin/analytics',
    '/admin/settings',
    '/onboarding',
  ];

  // List of auth routes
  const authPaths = ['/login', '/register'];

  // Public routes that don't require authentication
  const publicPaths = ['/', '/api/health', '/api/users', '/[handle]'];

  // Check if the current path is protected
  const isProtectedPath = protectedPaths.some((p) => path.startsWith(p));
  const isAuthPath = authPaths.some((p) => path.startsWith(p));
  const isApiPath = path.startsWith('/api/');

  // For API routes that need protection (exclude public APIs)
  const protectedApiPaths = [
    '/api/edit',
    '/api/customize',
    '/api/links',
    '/api/categories',
    '/api/analytics',
    '/api/ai',
    '/api/templates/apply',
    '/api/qr/generate-styled',
    '/api/email-capture',
  ];

  const isProtectedApi = protectedApiPaths.some((p) => path.startsWith(p));

  try {
    // Get the session token
    const session = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    // If trying to access protected route without session
    if ((isProtectedPath || isProtectedApi) && !session) {
      // For API routes, return 401
      if (isApiPath) {
        return NextResponse.json(
          { error: 'Unauthorized - Please login' },
          { status: 401 }
        );
      }
      // For pages, redirect to login
      return NextResponse.redirect(new URL('/login', req.url));
    }

    // If logged in and trying to access auth pages, redirect to admin
    if (session && isAuthPath) {
      return NextResponse.redirect(new URL('/admin', req.url));
    }

    // Allow the request to proceed
    return NextResponse.next();
  } catch (error) {
    console.error('Middleware error:', error);
    // In case of error, protect the routes by default
    if (isProtectedPath || isProtectedApi) {
      if (isApiPath) {
        return NextResponse.json(
          { error: 'Authentication error' },
          { status: 500 }
        );
      }
      return NextResponse.redirect(new URL('/login', req.url));
    }
    return NextResponse.next();
  }
}

// Configure which routes the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
