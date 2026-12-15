import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@\//, replacement: `${root}apps/web/src/` },
      {
        find: "@ewc/ai-core",
        replacement: `${root}packages/ai-core/src/index.ts`,
      },
      {
        find: "@ewc/content-schema",
        replacement: `${root}packages/content-schema/src/index.ts`,
      },
      {
        find: "@ewc/content",
        replacement: `${root}content/src/index.ts`,
      },
    ],
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
    reporters: ["default"],
  },
});
