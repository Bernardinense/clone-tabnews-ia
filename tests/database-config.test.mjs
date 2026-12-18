import pg from "pg";
import { expect, test, vi } from "vitest";
import { getDatabaseConfig } from "../app/lib/database-config.mjs";

const { Client } = pg;

test("a conexão usa a porta publicada no host por padrão", () => {
  vi.stubEnv("DATABASE_URL", undefined);
  vi.stubEnv("DATABASE_HOST", undefined);
  vi.stubEnv("DATABASE_PORT", undefined);
  try {
    const config = getDatabaseConfig();
    expect(config.host).toBe("127.0.0.1");
    expect(config.port).toBe(5433);
  } finally {
    vi.unstubAllEnvs();
  }
});

test("a conexão aceita endereço e porta do ambiente local", () => {
  vi.stubEnv("DATABASE_URL", undefined);
  vi.stubEnv("DATABASE_HOST", "db.internal");
  vi.stubEnv("DATABASE_PORT", "6543");
  try {
    const config = getDatabaseConfig();
    expect(config.host).toBe("db.internal");
    expect(config.port).toBe(6543);
  } finally {
    vi.unstubAllEnvs();
  }
});

test("DATABASE_URL prevalece sobre credenciais separadas e habilita SSL", () => {
  const url =
    "postgresql://neon:senha-ficticia@db.example.com/neondb?sslmode=require";
  vi.stubEnv("DATABASE_URL", url);
  vi.stubEnv("DATABASE_HOST", "outro-host.example.com");
  vi.stubEnv("DATABASE_PORT", "5444");
  vi.stubEnv("POSTGRES_USER", "outro-usuario");
  try {
    const config = getDatabaseConfig();
    expect(config).toEqual({
      connectionString: url,
      ssl: true,
      connectionTimeoutMillis: 5_000,
    });
    const client = new Client(config);
    expect(client.connectionParameters.host).toBe("db.example.com");
    expect(client.connectionParameters.user).toBe("neon");
    expect(client.connectionParameters.ssl).toBeTruthy();
  } finally {
    vi.unstubAllEnvs();
  }
});

test("DATABASE_URL sem sslmode também habilita SSL", () => {
  vi.stubEnv("DATABASE_URL", "postgresql://usuario:senha@db.example.com/banco");
  try {
    const client = new Client(getDatabaseConfig());
    expect(client.connectionParameters.ssl).toBe(true);
  } finally {
    vi.unstubAllEnvs();
  }
});
