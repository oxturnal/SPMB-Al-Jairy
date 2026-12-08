import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';
import { getEnv } from './env';

export const SESSION_COOKIE_NAME = 'spmb_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getAuthConfig() {
  return {
    username: getEnv('ADMIN_USERNAME', 'admin'),
    password: getEnv('ADMIN_PASSWORD', 'aljairy-admin'),
    secret: getEnv('ADMIN_SESSION_SECRET', 'spmb-al-jairy-dev-session-secret-change-me'),
  };
}

function signPayload(payloadBase64: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payloadBase64).digest('base64url');
}

function safeEqualText(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const cfg = getAuthConfig();
  if (!cfg.password) return false;
  return safeEqualText(username.trim(), cfg.username) && safeEqualText(password, cfg.password);
}

export function createSessionToken(username: string): string {
  const cfg = getAuthConfig();
  const payload = {
    u: username,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadBase64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(payloadBase64, cfg.secret);
  return `${payloadBase64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): { valid: boolean; username?: string } {
  if (!token) return { valid: false };
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payloadBase64, providedSignature] = parts;
  const cfg = getAuthConfig();
  const expectedSignature = signPayload(payloadBase64, cfg.secret);

  if (!safeEqualText(providedSignature, expectedSignature)) {
    return { valid: false };
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadBase64, 'base64url').toString('utf8')) as {
      u?: string;
      exp?: number;
    };
    if (!decoded.u || !decoded.exp || Date.now() > decoded.exp) {
      return { valid: false };
    }
    return { valid: true, username: decoded.u };
  } catch {
    return { valid: false };
  }
}

export function getAdminSession(cookies: AstroCookies): { authenticated: boolean; username?: string } {
  const token = cookies.get(SESSION_COOKIE_NAME)?.value;
  const result = verifySessionToken(token);
  return result.valid ? { authenticated: true, username: result.username } : { authenticated: false };
}

export function setAdminSessionCookie(cookies: AstroCookies, username: string, isHttps = false): void {
  const token = createSessionToken(username);
  cookies.set(SESSION_COOKIE_NAME, token, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export function clearAdminSessionCookie(cookies: AstroCookies): void {
  cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}
