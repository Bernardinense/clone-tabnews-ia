import { inject, test } from "vitest";

test("status sem expect (falha intencional)", async () => {
  await fetch(new URL("/api/v1/status", inject("baseURL")));
});
