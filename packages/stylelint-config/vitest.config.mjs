import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    test: {
      include: ["tests/**/*.test.js"],
      maxWorkers: env.CI ? 2 : undefined,
    },
  };
});
