import { defineConfig } from "vitest/config";
import path from "node:path";

// Minimal Vitest setup. Tests run in a Node environment because we only
// cover pure-function utilities — no DOM, no React rendering. The TypeScript
// path alias mirrors `tsconfig.json` so test files can use `@/...` imports
// identically to source code.
export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    // Surface uncaught errors instead of swallowing them — important for the
    // defensive utilities, which are supposed to NEVER throw on bad input.
    dangerouslyIgnoreUnhandledErrors: false,
    coverage: {
      provider: "v8",
      // Default reporter is text + html; we keep both so CI can grep the
      // text output and humans can browse the html report.
      reporter: ["text", "html"],
      // Coverage only for the modules we actually test today, so we don't
      // report 0% on every UI component and skew the headline number.
      include: [
        "src/shared/api/unwrapList.ts",
        "src/features/challenges/utils/normalizeCode.ts",
        "src/features/adaptive-learning/utils/skillMeta.ts",
        "src/features/reviews/utils/reviewMeta.ts",
        "src/features/leaderboard/utils/leagueMeta.ts",
        "src/features/challenges/validators/fizzbuzz.validator.ts",
      ],
    },
  },
});
