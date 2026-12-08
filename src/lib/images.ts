import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { RowDataPacket } from 'mysql2/promise';
import { getDb } from './db';
import { IMAGE_SLOTS, IMAGE_SLOT_MAP, type ImageSlotDefinition } from './image-slots';

export interface SiteImageRecord extends ImageSlotDefinition {
  imageUrl: string;
  altText: string;
  updatedAt: string | null;
  isCustomized: boolean;
}

export interface SiteImagesResult {
  items: SiteImageRecord[];
  dbConnected: boolean;
  dbError?: string;
}

interface SiteImageRow extends RowDataPacket {
  slot_key: string;
  section: string;
  label: string;
  description: string;
  image_url: string;
  default_url: string;
  alt_text: string;
  default_alt: string;
  sort_order: number;
  updated_at: Date | string;
}

export const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_IMAGE_MIMES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
  'image/gif': '.gif',
};

function defaultRecord(slot: ImageSlotDefinition): SiteImageRecord {
  return {
    ...slot,
    imageUrl: slot.defaultUrl,
    altText: slot.defaultAlt,
    updatedAt: null,
    isCustomized: false,
  };
}

export async function getAllSiteImages(): Promise<SiteImagesResult> {
  try {
    const db = await getDb();
    const [rows] = await db.query<SiteImageRow[]>(
      'SELECT slot_key, image_url, alt_text, updated_at FROM site_images ORDER BY sort_order ASC',
    );

    const rowMap = new Map(rows.map((r) => [r.slot_key, r]));
    const items = IMAGE_SLOTS.map((slot) => {
      const row = rowMap.get(slot.slotKey);
      if (!row) return defaultRecord(slot);

      const imageUrl = row.image_url || slot.defaultUrl;
      const altText = row.alt_text || slot.defaultAlt;
      const updatedAt =
        row.updated_at instanceof Date
          ? row.updated_at.toISOString()
          : row.updated_at
            ? String(row.updated_at)
            : null;

      return {
        ...slot,
        imageUrl,
        altText,
        updatedAt,
        isCustomized: imageUrl !== slot.defaultUrl || altText !== slot.defaultAlt,
      };
    });

    return { items, dbConnected: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal terhubung ke MySQL';
    return {
      items: IMAGE_SLOTS.map(defaultRecord),
      dbConnected: false,
      dbError: message,
    };
  }
}

export async function getSiteImageMap(): Promise<Record<string, { url: string; alt: string }>> {
  const { items } = await getAllSiteImages();
  const map: Record<string, { url: string; alt: string }> = {};
  for (const item of items) {
    map[item.slotKey] = {
      url: item.imageUrl,
      alt: item.altText,
    };
  }
  return map;
}

async function removeManagedUploadIfUnused(imageUrl: string, currentSlotKey: string): Promise<void> {
  if (!imageUrl.startsWith('/uploads/')) return;
  const filename = path.basename(imageUrl);
  if (!filename || filename === '.gitkeep') return;

  try {
    const db = await getDb();
    const [rows] = await db.query<RowDataPacket[]>(
      'SELECT slot_key FROM site_images WHERE image_url = ? AND slot_key <> ? LIMIT 1',
      [imageUrl, currentSlotKey],
    );
    if (rows.length > 0) return;

    const fullPath = path.join(UPLOAD_DIR, filename);
    if (fullPath.startsWith(UPLOAD_DIR + path.sep)) {
      await fs.unlink(fullPath).catch(() => {});
    }
  } catch {
    // Best-effort cleanup
  }
}

export async function saveUploadedFile(slotKey: string, file: File): Promise<string> {
  if (!IMAGE_SLOT_MAP.has(slotKey)) {
    throw new Error('Slot gambar tidak dikenal.');
  }

  const ext = ALLOWED_IMAGE_MIMES[file.type];
  if (!ext) {
    throw new Error('Format file harus berupa JPG, PNG, WebP, AVIF, atau GIF.');
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Ukuran file maksimal 5 MB.');
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const randomTag = crypto.randomBytes(4).toString('hex');
  const safeName = `${slotKey}-${Date.now()}-${randomTag}${ext}`;
  const targetPath = path.join(UPLOAD_DIR, safeName);

  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(targetPath, buffer);

  return `/uploads/${safeName}`;
}

export async function updateSiteImage(params: {
  slotKey: string;
  imageUrl?: string;
  altText?: string;
}): Promise<SiteImageRecord> {
  const slot = IMAGE_SLOT_MAP.get(params.slotKey);
  if (!slot) {
    throw new Error('Slot gambar tidak ditemukan.');
  }

  const db = await getDb();
  const [existingRows] = await db.query<SiteImageRow[]>(
    'SELECT image_url, alt_text FROM site_images WHERE slot_key = ? LIMIT 1',
    [slot.slotKey],
  );
  const existing = existingRows[0];
  const previousUrl = existing?.image_url || slot.defaultUrl;

  const nextUrl = params.imageUrl?.trim() || previousUrl;
  const nextAlt =
    params.altText !== undefined ? params.altText.trim() || slot.defaultAlt : existing?.alt_text || slot.defaultAlt;

  await db.execute(
    'UPDATE site_images SET image_url = ?, alt_text = ? WHERE slot_key = ?',
    [nextUrl, nextAlt, slot.slotKey],
  );

  if (nextUrl !== previousUrl) {
    await removeManagedUploadIfUnused(previousUrl, slot.slotKey);
  }

  const [updatedRows] = await db.query<SiteImageRow[]>(
    'SELECT image_url, alt_text, updated_at FROM site_images WHERE slot_key = ? LIMIT 1',
    [slot.slotKey],
  );
  const updated = updatedRows[0];

  return {
    ...slot,
    imageUrl: updated?.image_url || nextUrl,
    altText: updated?.alt_text || nextAlt,
    updatedAt:
      updated?.updated_at instanceof Date
        ? updated.updated_at.toISOString()
        : updated?.updated_at
          ? String(updated.updated_at)
          : new Date().toISOString(),
    isCustomized: (updated?.image_url || nextUrl) !== slot.defaultUrl || (updated?.alt_text || nextAlt) !== slot.defaultAlt,
  };
}

export async function resetSiteImage(slotKey: string): Promise<SiteImageRecord> {
  const slot = IMAGE_SLOT_MAP.get(slotKey);
  if (!slot) {
    throw new Error('Slot gambar tidak ditemukan.');
  }

  return updateSiteImage({
    slotKey,
    imageUrl: slot.defaultUrl,
    altText: slot.defaultAlt,
  });
}
