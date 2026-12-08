import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import { checkDbHealth, getDb } from '../../../lib/db';
import {
  getAllSiteImages,
  resetSiteImage,
  saveUploadedFile,
  updateSiteImage,
} from '../../../lib/images';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ cookies }) => {
  const session = getAdminSession(cookies);
  if (!session.authenticated) {
    return jsonResponse({ ok: false, error: 'Unauthorized' }, 401);
  }

  const [images, health] = await Promise.all([getAllSiteImages(), checkDbHealth()]);
  return jsonResponse({
    ok: true,
    health,
    items: images.items,
  });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const session = getAdminSession(cookies);
  if (!session.authenticated) {
    return jsonResponse({ ok: false, error: 'Sesi habis. Silakan login kembali.' }, 401);
  }

  try {
    const formData = await request.formData();
    const slotKey = String(formData.get('slotKey') ?? '').trim();
    const action = String(formData.get('action') ?? 'update').trim();
    const altText = formData.has('altText') ? String(formData.get('altText') ?? '') : undefined;
    const fileEntry = formData.get('file');

    if (!slotKey) {
      return jsonResponse({ ok: false, error: 'slotKey wajib diisi.' }, 400);
    }

    // Ensure MySQL is reachable before storing uploaded files on disk
    await getDb();

    if (action === 'reset') {
      const item = await resetSiteImage(slotKey);
      return jsonResponse({ ok: true, item, message: 'Gambar dikembalikan ke bawaan.' });
    }

    let imageUrl: string | undefined;
    if (fileEntry instanceof File && fileEntry.size > 0) {
      imageUrl = await saveUploadedFile(slotKey, fileEntry);
    }

    if (!imageUrl && altText === undefined) {
      return jsonResponse({ ok: false, error: 'Pilih file gambar atau ubah teks alt.' }, 400);
    }

    const item = await updateSiteImage({
      slotKey,
      imageUrl,
      altText,
    });

    return jsonResponse({
      ok: true,
      item,
      message: imageUrl ? 'Gambar berhasil diperbarui.' : 'Keterangan gambar berhasil disimpan.',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyimpan perubahan gambar.';
    return jsonResponse({ ok: false, error: message }, 400);
  }
};
