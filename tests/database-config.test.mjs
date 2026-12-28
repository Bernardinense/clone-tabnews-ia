import pg from "pg";
import { expect, test } from "vitest";
import { getDatabaseConfig } from "../app/lib/database-config.mjs";

const { Client } = pg;

function withEnvironment(overrides, run) {
  const previous = new Map(
    Object.keys(overrides).map((key) => [key, process.env[key]]),
  );

  try {
    for (const [key, value] of Object.entries(overrides)) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
    return run();
  } finally {
    for (const [key, value] of previous) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  }
}

test("a conexão usa a porta publicada no host por padrão", () => {
  withEnvironment(
    {
      DATABASE_URL: undefined,
      DATABASE_HOST: undefined,
      DATABASE_PORT: undefined,
    },
    () => {
      const config = getDatabaseConfig();
      expect(config.host).toBe("127.0.0.1");
      expect(config.port).toBe(5433);
    },
  );
});

test("a conexão aceita endereço e porta do ambiente local", () => {
  withEnvironment(
    {
      DATABASE_URL: undefined,
      DATABASE_HOST: "db.internal",
      DATABASE_PORT: "6543",
    },
    () => {
      const config = getDatabaseConfig();
      expect(config.host).toBe("db.internal");
      expect(config.port).toBe(6543);
    },
  );
});

test("DATABASE_URL prevalece sobre credenciais separadas e habilita SSL", () => {
  const url =
    "postgresql://neon:senha-ficticia@db.example.com/neondb?sslmode=require";
  withEnvironment(
    {
      DATABASE_URL: url,
      DATABASE_HOST: "outro-host.example.com",
      DATABASE_PORT: "5444",
      POSTGRES_USER: "outro-usuario",
    },
    () => {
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
    },
  );
});

test("DATABASE_URL sem sslmode também habilita SSL", () => {
  withEnvironment(
    { DATABASE_URL: "postgresql://usuario:senha@db.example.com/banco" },
    () => {
      const client = new Client(getDatabaseConfig());
      expect(client.connectionParameters.ssl).toBe(true);
    },
  );
});
