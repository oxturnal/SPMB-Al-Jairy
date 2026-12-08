import type { APIRoute } from 'astro';
import { setAdminSessionCookie, verifyAdminCredentials } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies, url }) => {
  let username = '';
  let password = '';

  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const body = (await request.json().catch(() => ({}))) as { username?: string; password?: string };
    username = String(body.username ?? '');
    password = String(body.password ?? '');
  } else {
    const formData = await request.formData();
    username = String(formData.get('username') ?? '');
    password = String(formData.get('password') ?? '');
  }

  if (!verifyAdminCredentials(username, password)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Username atau password admin salah.' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const isHttps =
    url.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https';
  setAdminSessionCookie(cookies, username.trim(), isHttps);

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
