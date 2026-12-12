import { getRequestContext } from '@cloudflare/next-on-pages';

// The Cloudflare D1 database bound as `DB` (see wrangler.toml).
export function getDB(): D1Database {
  return getRequestContext().env.DB;
}

// A short, collision-resistant id for a row.
export function rowId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
}
