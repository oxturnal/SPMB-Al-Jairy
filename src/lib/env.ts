import fs from 'node:fs';
import path from 'node:path';

let envLoaded = false;
const parsedDotEnv: Record<string, string> = {};

function loadDotEnvOnce() {
  if (envLoaded) return;
  envLoaded = true;

  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (!fs.existsSync(envPath)) return;

    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIndex = trimmed.indexOf('=');
      if (eqIndex <= 0) continue;

      const key = trimmed.slice(0, eqIndex).trim();
      let value = trimmed.slice(eqIndex + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      parsedDotEnv[key] = value;
    }
  } catch {
    // Ignore .env read errors; fall back to process.env / defaults
  }
}

export function getEnv(key: string, fallback = ''): string {
  if (process.env[key] !== undefined) {
    return process.env[key] as string;
  }

  const metaEnv = import.meta.env as Record<string, string | undefined>;
  if (metaEnv?.[key] !== undefined) {
    return metaEnv[key] as string;
  }

  loadDotEnvOnce();
  if (parsedDotEnv[key] !== undefined) {
    return parsedDotEnv[key];
  }

  return fallback;
}
