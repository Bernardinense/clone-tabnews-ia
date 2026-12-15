import pg from "pg";
import { getDatabaseConfig } from "../../../lib/database-config.mjs";

const { Client } = pg;

export async function GET() {
  const client = new Client(getDatabaseConfig());

  try {
    await client.connect();
    const { rows } = await client.query(`
      SELECT current_setting('server_version') AS version,
             current_setting('max_connections')::int AS max_connections,
             (SELECT count(*)::int FROM pg_stat_activity
              WHERE backend_type = 'client backend') AS opened_connections
    `);
    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: { database: { ...rows[0], version: "0.0.0" } },
    });
  } finally {
    await client.end();
  }
}
