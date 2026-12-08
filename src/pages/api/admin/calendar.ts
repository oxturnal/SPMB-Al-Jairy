import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import {
  createCalendarRow,
  deleteCalendarRow,
  getRegistrationCalendar,
  resetRegistrationCalendar,
  updateCalendarRow,
} from '../../../lib/tables';

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ cookies }) => {
  const session = getAdminSession(cookies);
  if (!session.authenticated) {
    return json({ ok: false, error: 'Unauthorized' }, 401);
  }

  const result = await getRegistrationCalendar();
  return json({ ok: true, ...result });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const session = getAdminSession(cookies);
  if (!session.authenticated) {
    return json({ ok: false, error: 'Sesi habis. Silakan login kembali.' }, 401);
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const action = String(body.action ?? '').trim();

    if (action === 'reset') {
      const rows = await resetRegistrationCalendar();
      return json({ ok: true, rows, message: 'Tabel kalender dikembalikan ke bawaan.' });
    }

    if (action === 'delete') {
      const id = Number(body.id);
      if (!Number.isInteger(id) || id <= 0) {
        return json({ ok: false, error: 'ID baris tidak valid.' }, 400);
      }
      await deleteCalendarRow(id);
      return json({ ok: true, message: 'Baris kalender berhasil dihapus.' });
    }

    const tahap = String(body.tahap ?? '').trim();
    const periode = String(body.periode ?? '').trim();
    const seleksi = String(body.seleksi ?? '').trim();
    const pengumuman = String(body.pengumuman ?? '').trim();
    const laporDiri = String(body.laporDiri ?? '').trim();

    if (!tahap || !periode || !seleksi || !pengumuman || !laporDiri) {
      return json({ ok: false, error: 'Semua kolom kalender wajib diisi.' }, 400);
    }

    if (action === 'create') {
      const row = await createCalendarRow({
        tahap,
        periode,
        seleksi,
        pengumuman,
        laporDiri,
        sortOrder: body.sortOrder !== undefined ? Number(body.sortOrder) : undefined,
      });
      return json({ ok: true, row, message: 'Baris kalender berhasil ditambahkan.' });
    }

    if (action === 'update') {
      const id = Number(body.id);
      const sortOrder = Number(body.sortOrder ?? 0);
      if (!Number.isInteger(id) || id <= 0) {
        return json({ ok: false, error: 'ID baris tidak valid.' }, 400);
      }
      const row = await updateCalendarRow({
        id,
        tahap,
        periode,
        seleksi,
        pengumuman,
        laporDiri,
        sortOrder,
      });
      return json({ ok: true, row, message: 'Baris kalender berhasil disimpan.' });
    }

    return json({ ok: false, error: 'Aksi tidak dikenal.' }, 400);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memperbarui kalender.';
    return json({ ok: false, error: message }, 400);
  }
};
