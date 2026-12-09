import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierConfig,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "artifacts/**",
    "playwright-report/**",
    "test-results/**",
    "drizzle/**",
    "next-env.d.ts",
  ]),
  // Machine-enforced AGENTS.md invariants: fail the inner loop instead of
  // relying on the agent to remember prose rules.
  {
    files: ["src/**/*.ts", "src/**/*.tsx"],
    rules: {
      // Both selectors must live in one config: flat-config rule entries with
      // overlapping `files` patterns would otherwise override each other.
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ExportNamedDeclaration > VariableDeclaration > VariableDeclarator[id.name=/^(runtime|dynamic|revalidate|fetchCache|preferredRegion|maxDuration)$/]",
          message:
            'cacheComponents: true forbids route segment config exports. Use "use cache" and cacheLife instead.',
        },
        {
          selector: "Literal[value=/^#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?$/]",
          message:
            "Use semantic Tailwind tokens from src/app/globals.css instead of hardcoded hex colors.",
        },
      ],
    },
  },
]);

export default eslintConfig;
