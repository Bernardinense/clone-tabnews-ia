import { expect, test, vi } from "vitest";
import { getDatabaseConfig } from "../app/lib/database-config.mjs";

test("a conexão usa a porta publicada no host por padrão", () => {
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
