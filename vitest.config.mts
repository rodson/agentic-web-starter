import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      // Vitest resolves modules under the client condition, where the real
      // `server-only` marker throws. Server-only modules are still testable.
      "server-only": path.resolve(import.meta.dirname, "./vitest.server-only.ts"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.ts", "packages/**/*.test.ts"],
    exclude: [
      "e2e/**",
      "node_modules/**",
      ".next/**",
      // npm run cli:pack writes a reduced copy of the repo here; its tests
      // assert invariants of the full repo and must not be collected.
      "packages/create-agentic-web/template/**",
    ],
  },
});
