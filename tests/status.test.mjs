import pg from "pg";
import { expect, inject, test } from "vitest";
import { getDatabaseConfig } from "../app/lib/database-config.mjs";

const { Client } = pg;

test("GET /api/v1/status responde com horário e dados do PostgreSQL real", async () => {
  const before = Date.now();
  const response = await fetch(new URL("/api/v1/status", inject("baseURL")));
  const after = Date.now();

  expect(response.status).toBe(200);
  const body = await response.json();
  expect(Date.parse(body.updated_at)).toBeGreaterThanOrEqual(before);
  expect(Date.parse(body.updated_at)).toBeLessThanOrEqual(after);

  const client = new Client(getDatabaseConfig());
  await client.connect();
  try {
    const { rows } = await client.query(`
      SELECT current_setting('server_version') AS version,
             current_setting('max_connections')::int AS max_connections,
             (SELECT count(*)::int FROM pg_stat_activity
              WHERE backend_type = 'client backend') AS opened_connections
    `);
    expect(body.dependencies.database.version).toBe(rows[0].version);
    expect(body.dependencies.database.max_connections).toBe(
      rows[0].max_connections,
    );
    expect(
      Number.isInteger(body.dependencies.database.opened_connections),
    ).toBe(true);
    expect(
      body.dependencies.database.opened_connections,
    ).toBeGreaterThanOrEqual(1);
    expect(rows[0].opened_connections).toBeGreaterThanOrEqual(1);
  } finally {
    await client.end();
  }
});
