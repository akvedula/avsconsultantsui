import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { include: ["{app,infra}/**/*.test.ts"] },
});
