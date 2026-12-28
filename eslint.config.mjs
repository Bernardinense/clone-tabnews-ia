import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    extends: [js.configs.recommended],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.{test,spec}.{js,jsx,mjs,cjs}"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: "Os testes devem usar dependências reais, sem mocks.",
          doMock: "Os testes devem usar dependências reais, sem mocks.",
          mockObject: "Os testes devem usar dependências reais, sem mocks.",
          fn: "Os testes devem usar dependências reais, sem mocks.",
          spyOn: "Os testes devem usar dependências reais, sem mocks.",
          stubGlobal: "Os testes devem usar dependências reais, sem mocks.",
          stubEnv: "Os testes devem usar dependências reais, sem mocks.",
          importMock: "Os testes devem usar dependências reais, sem mocks.",
          mocked: "Os testes devem usar dependências reais, sem mocks.",
        },
      ],
    },
  },
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
