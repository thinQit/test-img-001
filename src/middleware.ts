import { NextRequest, NextResponse } from 'next/server';
import { getTokenFromHeader, verifyToken } from '@/lib/auth';

export const runtime = 'nodejs';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  if (pathname.startsWith('/api/auth')) {
    return NextResponse.next();
  }

  if (request.method === 'GET') {
    return NextResponse.next();
  }

  const apiKey = request.headers.get('x-api-key');
  const expectedKey = process.env.ADMIN_API_KEY;
  if (expectedKey && apiKey === expectedKey) {
    return NextResponse.next();
  }

  const token = getTokenFromHeader(request.headers.get('authorization'));
  if (token) {
    try {
      const payload = verifyToken(token);
      const role = typeof payload.role === 'string' ? payload.role : undefined;
      if (role === 'admin') {
        return NextResponse.next();
      }
    } catch (_error) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
  }

  return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
}

export const config = {
  matcher: ['/api/:path*']
};
