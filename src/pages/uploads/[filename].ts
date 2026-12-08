import type { APIRoute } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
import { UPLOAD_DIR } from '../../lib/images';

const CONTENT_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
};

const SAFE_FILENAME_RE = /^[a-z0-9_-]+\.(jpg|jpeg|png|webp|avif|gif)$/i;

export const GET: APIRoute = async ({ params }) => {
  const filename = params.filename;
  if (!filename || !SAFE_FILENAME_RE.test(filename)) {
    return new Response('Not Found', { status: 404 });
  }

  const resolvedPath = path.resolve(UPLOAD_DIR, filename);
  if (!resolvedPath.startsWith(UPLOAD_DIR + path.sep)) {
    return new Response('Forbidden', { status: 403 });
  }

  try {
    const fileBuffer = await fs.readFile(resolvedPath);
    const ext = path.extname(filename).toLowerCase();
    return new Response(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': CONTENT_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not Found', { status: 404 });
  }
};
