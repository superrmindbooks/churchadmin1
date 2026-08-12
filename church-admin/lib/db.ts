import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { D1Database } from "@cloudflare/workers-types";

// On Cloudflare, the database is a D1 binding (SQLite that lives on
// Cloudflare's edge — no server or file on disk to manage). The tables
// themselves are created once via the schema.sql migration, not here.
export async function getDb(): Promise<D1Database> {
  const { env } = await getCloudflareContext({ async: true });
  const db = (env as unknown as { DB: D1Database }).DB;
  if (!db) {
    throw new Error(
      "D1 database binding \"DB\" was not found. Make sure wrangler.jsonc has a d1_databases " +
        "entry named \"DB\", and that you've run the schema.sql migration against it."
    );
  }
  return db;
}
