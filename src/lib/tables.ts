import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import {
  feePackages as defaultFeePackages,
  registrationCalendar as defaultRegistrationCalendar,
  type CalendarRow,
  type FeePackage,
  type FeeRow,
} from '../data/spmb';
import { getDb } from './db';

export interface CalendarRowRecord extends CalendarRow {
  id: number;
  sortOrder: number;
}

export interface FeeRowRecord extends FeeRow {
  id: number;
  packageId: string;
  sortOrder: number;
}

export interface FeePackageRecord extends FeePackage {
  sortOrder: number;
  rows: FeeRowRecord[];
}

interface CalendarDbRow extends RowDataPacket {
  id: number;
  tahap: string;
  periode: string;
  seleksi: string;
  pengumuman: string;
  lapor_diri: string;
  sort_order: number;
}

interface FeePackageDbRow extends RowDataPacket {
  id: string;
  title: string;
  sort_order: number;
}

interface FeeRowDbRow extends RowDataPacket {
  id: number;
  package_id: string;
  kategori: string;
  form_tes: string;
  dspp: string;
  ipp: string;
  seragam: string;
  buku: string;
  kegiatan: string;
  total: string;
  sort_order: number;
}

function defaultCalendarRecords(): CalendarRowRecord[] {
  return defaultRegistrationCalendar.map((row, idx) => ({
    id: idx + 1,
    sortOrder: idx + 1,
    ...row,
  }));
}

function defaultFeePackageRecords(): FeePackageRecord[] {
  let nextRowId = 1;
  return defaultFeePackages.map((pkg, pIdx) => ({
    id: pkg.id,
    title: pkg.title,
    sortOrder: pIdx + 1,
    rows: pkg.rows.map((row, rIdx) => ({
      id: nextRowId++,
      packageId: pkg.id,
      sortOrder: rIdx + 1,
      ...row,
    })),
  }));
}

function mapCalendarRow(row: CalendarDbRow): CalendarRowRecord {
  return {
    id: row.id,
    tahap: row.tahap,
    periode: row.periode,
    seleksi: row.seleksi,
    pengumuman: row.pengumuman,
    laporDiri: row.lapor_diri,
    sortOrder: row.sort_order,
  };
}

function mapFeeRow(row: FeeRowDbRow): FeeRowRecord {
  return {
    id: row.id,
    packageId: row.package_id,
    kategori: row.kategori,
    formTes: row.form_tes,
    dspp: row.dspp,
    ipp: row.ipp,
    seragam: row.seragam,
    buku: row.buku,
    kegiatan: row.kegiatan,
    total: row.total,
    sortOrder: row.sort_order,
  };
}

export async function getRegistrationCalendar(): Promise<{
  rows: CalendarRowRecord[];
  dbConnected: boolean;
}> {
  try {
    const db = await getDb();
    const [rows] = await db.query<CalendarDbRow[]>(
      'SELECT id, tahap, periode, seleksi, pengumuman, lapor_diri, sort_order FROM registration_calendar ORDER BY sort_order ASC, id ASC',
    );
    return {
      rows: rows.map(mapCalendarRow),
      dbConnected: true,
    };
  } catch {
    return {
      rows: defaultCalendarRecords(),
      dbConnected: false,
    };
  }
}

export async function createCalendarRow(input: CalendarRow & { sortOrder?: number }): Promise<CalendarRowRecord> {
  const db = await getDb();
  const [maxRows] = await db.query<RowDataPacket[]>(
    'SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM registration_calendar',
  );
  const sortOrder = input.sortOrder ?? Number(maxRows[0]?.max_order ?? 0) + 1;

  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO registration_calendar (tahap, periode, seleksi, pengumuman, lapor_diri, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      input.tahap.trim(),
      input.periode.trim(),
      input.seleksi.trim(),
      input.pengumuman.trim(),
      input.laporDiri.trim(),
      sortOrder,
    ],
  );

  const [rows] = await db.query<CalendarDbRow[]>(
    'SELECT id, tahap, periode, seleksi, pengumuman, lapor_diri, sort_order FROM registration_calendar WHERE id = ?',
    [result.insertId],
  );
  return mapCalendarRow(rows[0]);
}

export async function updateCalendarRow(input: CalendarRowRecord): Promise<CalendarRowRecord> {
  const db = await getDb();
  await db.execute(
    `UPDATE registration_calendar
     SET tahap = ?, periode = ?, seleksi = ?, pengumuman = ?, lapor_diri = ?, sort_order = ?
     WHERE id = ?`,
    [
      input.tahap.trim(),
      input.periode.trim(),
      input.seleksi.trim(),
      input.pengumuman.trim(),
      input.laporDiri.trim(),
      input.sortOrder,
      input.id,
    ],
  );

  const [rows] = await db.query<CalendarDbRow[]>(
    'SELECT id, tahap, periode, seleksi, pengumuman, lapor_diri, sort_order FROM registration_calendar WHERE id = ?',
    [input.id],
  );
  if (!rows[0]) {
    throw new Error('Baris kalender tidak ditemukan.');
  }
  return mapCalendarRow(rows[0]);
}

export async function deleteCalendarRow(id: number): Promise<void> {
  const db = await getDb();
  const [result] = await db.execute<ResultSetHeader>('DELETE FROM registration_calendar WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    throw new Error('Baris kalender tidak ditemukan.');
  }
}

export async function resetRegistrationCalendar(): Promise<CalendarRowRecord[]> {
  const db = await getDb();
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('DELETE FROM registration_calendar');
    for (let i = 0; i < defaultRegistrationCalendar.length; i++) {
      const row = defaultRegistrationCalendar[i];
      await conn.execute(
        `INSERT INTO registration_calendar (tahap, periode, seleksi, pengumuman, lapor_diri, sort_order)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [row.tahap, row.periode, row.seleksi, row.pengumuman, row.laporDiri, i + 1],
      );
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }

  const { rows } = await getRegistrationCalendar();
  return rows;
}

export async function getFeePackages(): Promise<{
  packages: FeePackageRecord[];
  dbConnected: boolean;
}> {
  try {
    const db = await getDb();
    const [pkgRows] = await db.query<FeePackageDbRow[]>(
      'SELECT id, title, sort_order FROM fee_packages ORDER BY sort_order ASC, id ASC',
    );
    const [feeRows] = await db.query<FeeRowDbRow[]>(
      `SELECT id, package_id, kategori, form_tes, dspp, ipp, seragam, buku, kegiatan, total, sort_order
       FROM fee_rows ORDER BY sort_order ASC, id ASC`,
    );

    const rowsByPackage = new Map<string, FeeRowRecord[]>();
    for (const row of feeRows) {
      const list = rowsByPackage.get(row.package_id) ?? [];
      list.push(mapFeeRow(row));
      rowsByPackage.set(row.package_id, list);
    }

    return {
      packages: pkgRows.map((pkg) => ({
        id: pkg.id,
        title: pkg.title,
        sortOrder: pkg.sort_order,
        rows: rowsByPackage.get(pkg.id) ?? [],
      })),
      dbConnected: true,
    };
  } catch {
    return {
      packages: defaultFeePackageRecords(),
      dbConnected: false,
    };
  }
}

export async function updateFeePackageTitle(packageId: string, title: string): Promise<void> {
  const db = await getDb();
  const [result] = await db.execute<ResultSetHeader>('UPDATE fee_packages SET title = ? WHERE id = ?', [
    title.trim(),
    packageId,
  ]);
  if (result.affectedRows === 0) {
    throw new Error('Paket biaya tidak ditemukan.');
  }
}

export async function createFeeRow(
  input: FeeRow & { packageId: string; sortOrder?: number },
): Promise<FeeRowRecord> {
  const db = await getDb();
  const [maxRows] = await db.query<RowDataPacket[]>(
    'SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM fee_rows WHERE package_id = ?',
    [input.packageId],
  );
  const sortOrder = input.sortOrder ?? Number(maxRows[0]?.max_order ?? 0) + 1;

  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO fee_rows
      (package_id, kategori, form_tes, dspp, ipp, seragam, buku, kegiatan, total, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.packageId,
      input.kategori.trim(),
      input.formTes.trim(),
      input.dspp.trim(),
      input.ipp.trim(),
      input.seragam.trim(),
      input.buku.trim(),
      input.kegiatan.trim(),
      input.total.trim(),
      sortOrder,
    ],
  );

  const [rows] = await db.query<FeeRowDbRow[]>(
    `SELECT id, package_id, kategori, form_tes, dspp, ipp, seragam, buku, kegiatan, total, sort_order
     FROM fee_rows WHERE id = ?`,
    [result.insertId],
  );
  return mapFeeRow(rows[0]);
}

export async function updateFeeRow(input: FeeRowRecord): Promise<FeeRowRecord> {
  const db = await getDb();
  await db.execute(
    `UPDATE fee_rows
     SET kategori = ?, form_tes = ?, dspp = ?, ipp = ?, seragam = ?, buku = ?, kegiatan = ?, total = ?, sort_order = ?
     WHERE id = ?`,
    [
      input.kategori.trim(),
      input.formTes.trim(),
      input.dspp.trim(),
      input.ipp.trim(),
      input.seragam.trim(),
      input.buku.trim(),
      input.kegiatan.trim(),
      input.total.trim(),
      input.sortOrder,
      input.id,
    ],
  );

  const [rows] = await db.query<FeeRowDbRow[]>(
    `SELECT id, package_id, kategori, form_tes, dspp, ipp, seragam, buku, kegiatan, total, sort_order
     FROM fee_rows WHERE id = ?`,
    [input.id],
  );
  if (!rows[0]) {
    throw new Error('Baris biaya tidak ditemukan.');
  }
  return mapFeeRow(rows[0]);
}

export async function deleteFeeRow(id: number): Promise<void> {
  const db = await getDb();
  const [result] = await db.execute<ResultSetHeader>('DELETE FROM fee_rows WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    throw new Error('Baris biaya tidak ditemukan.');
  }
}

export async function resetFeePackages(): Promise<FeePackageRecord[]> {
  const db = await getDb();
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('DELETE FROM fee_rows');
    await conn.query('DELETE FROM fee_packages');

    for (let pIdx = 0; pIdx < defaultFeePackages.length; pIdx++) {
      const pkg = defaultFeePackages[pIdx];
      await conn.execute('INSERT INTO fee_packages (id, title, sort_order) VALUES (?, ?, ?)', [
        pkg.id,
        pkg.title,
        pIdx + 1,
      ]);

      for (let rIdx = 0; rIdx < pkg.rows.length; rIdx++) {
        const row = pkg.rows[rIdx];
        await conn.execute(
          `INSERT INTO fee_rows
            (package_id, kategori, form_tes, dspp, ipp, seragam, buku, kegiatan, total, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            pkg.id,
            row.kategori,
            row.formTes,
            row.dspp,
            row.ipp,
            row.seragam,
            row.buku,
            row.kegiatan,
            row.total,
            rIdx + 1,
          ],
        );
      }
    }

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }

  const { packages } = await getFeePackages();
  return packages;
}
