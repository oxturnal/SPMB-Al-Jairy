import mysql, { type Pool, type PoolOptions, type RowDataPacket } from 'mysql2/promise';
import { feePackages, registrationCalendar } from '../data/spmb';
import { getEnv } from './env';
import { IMAGE_SLOTS } from './image-slots';

let pool: Pool | null = null;
let initialized = false;
let initPromise: Promise<void> | null = null;

interface DbConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  uri?: string;
}

export function getDbConfig(): DbConfig {
  const databaseUrl = getEnv('DATABASE_URL').trim();
  if (databaseUrl) {
    const parsed = new URL(databaseUrl);
    return {
      host: parsed.hostname || '127.0.0.1',
      port: Number(parsed.port || '3306'),
      user: decodeURIComponent(parsed.username || 'root'),
      password: decodeURIComponent(parsed.password || ''),
      database: parsed.pathname.replace(/^\//, '') || 'spmb_al_jairy',
      uri: databaseUrl,
    };
  }

  return {
    host: getEnv('DB_HOST', '127.0.0.1'),
    port: Number(getEnv('DB_PORT', '3306')),
    user: getEnv('DB_USER', 'root'),
    password: getEnv('DB_PASSWORD', ''),
    database: getEnv('DB_NAME', 'spmb_al_jairy'),
  };
}

function getPool(): Pool {
  if (!pool) {
    const cfg = getDbConfig();
    const options: PoolOptions = {
      host: cfg.host,
      port: cfg.port,
      user: cfg.user,
      password: cfg.password,
      database: cfg.database,
      waitForConnections: true,
      connectionLimit: 10,
      connectTimeout: 5000,
    };
    pool = mysql.createPool(options);
  }
  return pool;
}

function escapeIdentifier(identifier: string): string {
  return `\`${identifier.replace(/`/g, '``')}\``;
}

async function runSchemaAndSeed(): Promise<void> {
  const cfg = getDbConfig();

  // Create database if it does not exist yet (best-effort; managed DBs may already pre-create it)
  try {
    const bootstrapConn = await mysql.createConnection({
      host: cfg.host,
      port: cfg.port,
      user: cfg.user,
      password: cfg.password,
      connectTimeout: 5000,
    });
    try {
      await bootstrapConn.query(
        `CREATE DATABASE IF NOT EXISTS ${escapeIdentifier(cfg.database)} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
      );
    } finally {
      await bootstrapConn.end();
    }
  } catch {
    // Proceed to connect directly to target database in case user lacks CREATE DATABASE privilege
  }

  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS site_images (
      slot_key VARCHAR(64) NOT NULL PRIMARY KEY,
      section VARCHAR(64) NOT NULL,
      label VARCHAR(128) NOT NULL,
      description VARCHAR(255) NOT NULL DEFAULT '',
      image_url VARCHAR(512) NOT NULL,
      default_url VARCHAR(512) NOT NULL,
      alt_text VARCHAR(255) NOT NULL DEFAULT '',
      default_alt VARCHAR(255) NOT NULL DEFAULT '',
      sort_order INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  for (const slot of IMAGE_SLOTS) {
    await db.execute(
      `INSERT IGNORE INTO site_images
        (slot_key, section, label, description, image_url, default_url, alt_text, default_alt, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slot.slotKey,
        slot.section,
        slot.label,
        slot.description,
        slot.defaultUrl,
        slot.defaultUrl,
        slot.defaultAlt,
        slot.defaultAlt,
        slot.sortOrder,
      ],
    );
  }

  await db.query(`
    CREATE TABLE IF NOT EXISTS registration_calendar (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      tahap VARCHAR(128) NOT NULL,
      periode VARCHAR(128) NOT NULL,
      seleksi VARCHAR(128) NOT NULL,
      pengumuman VARCHAR(128) NOT NULL,
      lapor_diri VARCHAR(128) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const [calCountRows] = await db.query<RowDataPacket[]>(
    'SELECT COUNT(*) AS total FROM registration_calendar',
  );
  if (Number(calCountRows[0]?.total ?? 0) === 0) {
    for (let i = 0; i < registrationCalendar.length; i++) {
      const row = registrationCalendar[i];
      await db.execute(
        `INSERT INTO registration_calendar
          (tahap, periode, seleksi, pengumuman, lapor_diri, sort_order)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [row.tahap, row.periode, row.seleksi, row.pengumuman, row.laporDiri, i + 1],
      );
    }
  }

  await db.query(`
    CREATE TABLE IF NOT EXISTS fee_packages (
      id VARCHAR(32) NOT NULL PRIMARY KEY,
      title VARCHAR(191) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS fee_rows (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      package_id VARCHAR(32) NOT NULL,
      kategori VARCHAR(128) NOT NULL,
      form_tes VARCHAR(64) NOT NULL,
      dspp VARCHAR(64) NOT NULL,
      ipp VARCHAR(64) NOT NULL,
      seragam VARCHAR(64) NOT NULL,
      buku VARCHAR(64) NOT NULL,
      kegiatan VARCHAR(64) NOT NULL,
      total VARCHAR(64) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_fee_rows_package (package_id, sort_order),
      CONSTRAINT fk_fee_rows_package
        FOREIGN KEY (package_id) REFERENCES fee_packages(id)
        ON DELETE CASCADE ON UPDATE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const [pkgCountRows] = await db.query<RowDataPacket[]>(
    'SELECT COUNT(*) AS total FROM fee_packages',
  );
  if (Number(pkgCountRows[0]?.total ?? 0) === 0) {
    for (let pIdx = 0; pIdx < feePackages.length; pIdx++) {
      const pkg = feePackages[pIdx];
      await db.execute(
        'INSERT INTO fee_packages (id, title, sort_order) VALUES (?, ?, ?)',
        [pkg.id, pkg.title, pIdx + 1],
      );
      for (let rIdx = 0; rIdx < pkg.rows.length; rIdx++) {
        const row = pkg.rows[rIdx];
        await db.execute(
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
  }

  initialized = true;
}

export async function getDb(): Promise<Pool> {
  if (!initialized) {
    if (!initPromise) {
      initPromise = runSchemaAndSeed().catch((err) => {
        initPromise = null;
        throw err;
      });
    }
    await initPromise;
  }
  return getPool();
}

export async function checkDbHealth(): Promise<{ connected: boolean; error?: string; database: string }> {
  const cfg = getDbConfig();
  try {
    const db = await getDb();
    await db.query('SELECT 1');
    return { connected: true, database: cfg.database };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    return { connected: false, error: message, database: cfg.database };
  }
}
