import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken, CustomerJWTPayload, AdminJWTPayload } from '@/lib/server/jwt';

export async function getAuthenticatedCustomer(req?: NextRequest): Promise<CustomerJWTPayload | null> {
  try {
    let token: string | undefined;

    // 1. Try reading HTTP-only cookie
    const cookieStore = await cookies();
    token = cookieStore.get('gavran_token')?.value;

    // 2. Fallback to Authorization header
    if (!token && req) {
      const authHeader = req.headers.get('authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload || payload.type !== 'CUSTOMER') return null;

    return payload;
  } catch (err) {
    return null;
  }
}

export async function getAuthenticatedAdmin(req?: NextRequest): Promise<AdminJWTPayload | null> {
  try {
    let token: string | undefined;

    const cookieStore = await cookies();
    token = cookieStore.get('gavran_admin_token')?.value || cookieStore.get('gavran_token')?.value;

    if (!token && req) {
      const authHeader = req.headers.get('authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload || payload.type !== 'ADMIN') return null;

    return payload;
  } catch (err) {
    return null;
  }
}
