import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

const srcDir = fileURLToPath(new URL("./src", import.meta.url))

export default defineConfig({
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
  test: {
    environment: "node",
    clearMocks: true,
    restoreMocks: true,
    include: ["src/**/*.test.ts", "src/**/*.integration.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      reportsDirectory: "coverage",
      include: [
        "src/features/advisors/domain/**/*.ts",
        "src/features/advisors/application/**/*.ts",
        "src/features/advisors/contracts/**/*.ts",
        "src/features/advisors/infrastructure/**/*.ts",
        "src/app/api/advisors/route.ts",
      ],
      exclude: [
        "**/*.test.ts",
        "**/*.integration.test.ts",
        "**/presentation/**",
        "src/components/ui/**",
        "src/features/advisors/application/dtos/**",
        "src/features/advisors/application/ports/**",
        "vitest.config.mts",
        "next.config.ts",
        "eslint.config.mjs",
        "postcss.config.mjs",
        "**/*.d.ts",
      ],
    },
  },
})
