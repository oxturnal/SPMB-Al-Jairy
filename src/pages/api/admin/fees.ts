import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import {
  createFeeRow,
  deleteFeeRow,
  getFeePackages,
  resetFeePackages,
  updateFeePackageTitle,
  updateFeeRow,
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

  const result = await getFeePackages();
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
      const packages = await resetFeePackages();
      return json({ ok: true, packages, message: 'Semua tabel biaya dikembalikan ke bawaan.' });
    }

    if (action === 'update_package') {
      const packageId = String(body.packageId ?? '').trim();
      const title = String(body.title ?? '').trim();
      if (!packageId || !title) {
        return json({ ok: false, error: 'ID paket dan judul paket wajib diisi.' }, 400);
      }
      await updateFeePackageTitle(packageId, title);
      return json({ ok: true, message: 'Judul paket biaya berhasil disimpan.' });
    }

    if (action === 'delete_row') {
      const id = Number(body.id);
      if (!Number.isInteger(id) || id <= 0) {
        return json({ ok: false, error: 'ID baris tidak valid.' }, 400);
      }
      await deleteFeeRow(id);
      return json({ ok: true, message: 'Baris biaya berhasil dihapus.' });
    }

    const packageId = String(body.packageId ?? '').trim();
    const kategori = String(body.kategori ?? '').trim();
    const formTes = String(body.formTes ?? '0').trim();
    const dspp = String(body.dspp ?? '0').trim();
    const ipp = String(body.ipp ?? '0').trim();
    const seragam = String(body.seragam ?? '0').trim();
    const buku = String(body.buku ?? '0').trim();
    const kegiatan = String(body.kegiatan ?? '0').trim();
    const total = String(body.total ?? '0').trim();

    if (!kategori) {
      return json({ ok: false, error: 'Nama jalur/kategori wajib diisi.' }, 400);
    }

    if (action === 'create_row') {
      if (!packageId) {
        return json({ ok: false, error: 'packageId wajib diisi.' }, 400);
      }
      const row = await createFeeRow({
        packageId,
        kategori,
        formTes,
        dspp,
        ipp,
        seragam,
        buku,
        kegiatan,
        total,
        sortOrder: body.sortOrder !== undefined ? Number(body.sortOrder) : undefined,
      });
      return json({ ok: true, row, message: 'Baris biaya berhasil ditambahkan.' });
    }

    if (action === 'update_row') {
      const id = Number(body.id);
      const sortOrder = Number(body.sortOrder ?? 0);
      if (!Number.isInteger(id) || id <= 0) {
        return json({ ok: false, error: 'ID baris tidak valid.' }, 400);
      }
      const row = await updateFeeRow({
        id,
        packageId,
        kategori,
        formTes,
        dspp,
        ipp,
        seragam,
        buku,
        kegiatan,
        total,
        sortOrder,
      });
      return json({ ok: true, row, message: 'Baris biaya berhasil disimpan.' });
    }

    return json({ ok: false, error: 'Aksi tidak dikenal.' }, 400);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memperbarui tabel biaya.';
    return json({ ok: false, error: message }, 400);
  }
};
