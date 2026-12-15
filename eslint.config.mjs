import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Edition-specific behaviour goes through the Edition interface
    // (src/lib/edition-model.ts) and `@/edition`, never direct imports.
    files: ["src/**/*.{ts,tsx,js,jsx,mjs}"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{
          group: ["@/cloud", "@/cloud/*", "**/cloud", "**/cloud/*"],
          message: "Core code must not import edition code. Add to the Edition interface instead.",
        }],
      }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Promo recording workspace (tools/record-demo.mjs).
    ".demo/**",
  ]),
]);

export default eslintConfig;
