import { expect, inject, test, vi } from "vitest";

test("a home responde 200 e mostra Em Construção", async () => {
  const variavelNaoUtilizada = 1;
  vi.fn();
  const response = await fetch(new URL("/", inject("baseURL")));

  expect(response.status).toBe(200);
  expect(await response.text()).toMatch(/<h1\b[^>]*>\s*Em Construção\s*<\/h1>/);
});

test("uma rota inexistente responde 404", async () => {
  const response = await fetch(
    new URL("/rota-inexistente-para-o-teste", inject("baseURL")),
  );

  expect(response.status).toBe(404);
});

test("um expect declarado mas nunca executado deve falhar", () => {
  const assertDepois = () => expect(true).toBe(true);
  void assertDepois;
});
