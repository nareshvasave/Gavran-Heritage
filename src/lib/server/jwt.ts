import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-gavran-heritage-jwt-key-2026';
const JWT_EXPIRES_IN_SECONDS = 86400 * 7; // 7 days session

export interface CustomerJWTPayload {
  type: 'CUSTOMER';
  customerId: string;
  phone: string;
  name: string;
  exp?: number;
}

export interface AdminJWTPayload {
  type: 'ADMIN';
  adminId: string;
  email: string;
  name: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'STAFF' | 'DELIVERY_STAFF';
  exp?: number;
}

export type AnyJWTPayload = CustomerJWTPayload | AdminJWTPayload;

/**
 * Hash password using bcrypt with salt rounds = 10
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compare plain text password against bcrypt hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  if (!password || !hash) return false;
  // Fallback check for old PBKDF2 hashes if any exist
  if (hash.includes(':')) {
    const [salt, originalHash] = hash.split(':');
    if (!salt || !originalHash) return false;
    const computed = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
    return computed === originalHash;
  }
  return bcrypt.compare(password, hash);
}

export function signToken(payload: CustomerJWTPayload | AdminJWTPayload): string {
  const exp = Math.floor(Date.now() / 1000) + JWT_EXPIRES_IN_SECONDS;
  const fullPayload = { ...payload, exp };

  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');

  return `${header}.${body}.${signature}`;
}

export function verifyToken(token: string): AnyJWTPayload | null {
  try {
    const [header, body, signature] = token.split('.');
    if (!header || !body || !signature) return null;

    const expectedSignature = crypto
      .createHmac('sha256', JWT_SECRET)
      .update(`${header}.${body}`)
      .digest('base64url');

    if (signature !== expectedSignature) return null;

    const payload: AnyJWTPayload = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8'));
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch (err) {
    return null;
  }
}

export function checkRole(payload: AnyJWTPayload | null, allowedRoles: string[]): boolean {
  if (!payload || payload.type !== 'ADMIN') return false;
  return allowedRoles.includes(payload.role);
}

export function validateIndianMobile(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}
