import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: ["./tests/server.setup.mjs"],
    expect: {
      requireAssertions: true,
    },
  },
});
