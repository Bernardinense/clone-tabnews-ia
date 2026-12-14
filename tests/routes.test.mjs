import { expect, inject, test } from "vitest";

test("a home responde 200 e mostra Em Construção", async () => {
  const response = await fetch(new URL("/", inject("baseURL")));

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("Em Construção");
});

test("uma rota inexistente responde 404", async () => {
  const response = await fetch(
    new URL("/rota-inexistente-para-o-teste", inject("baseURL")),
  );

  expect(response.status).toBe(404);
});
