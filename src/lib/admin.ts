import type { NextRequest } from 'next/server';
import { getTokenFromHeader, verifyToken } from '@/lib/auth';

export function hasValidApiKey(request: NextRequest): boolean {
  const provided = request.headers.get('x-api-key');
  const expected = process.env.ADMIN_API_KEY;
  if (!expected || !provided) return false;
  return provided === expected;
}

export function isAdminRequest(request: NextRequest): boolean {
  if (hasValidApiKey(request)) return true;
  const token = getTokenFromHeader(request.headers.get('authorization'));
  if (!token) return false;
  try {
    const payload = verifyToken(token);
    const role = typeof payload.role === 'string' ? payload.role : undefined;
    return role === 'admin';
  } catch (_error) {
    return false;
  }
}
