import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      {
        // StyleX compiles away under Babel; with no compiler step under Vitest,
        // the flavor components render against a shim instead.
        find: /^@stylexjs\/stylex$/,
        replacement: `${here}src/test/stylex-shim.ts`,
      },
    ],
  },
  css: {
    modules: {
      // Readable class names: `styles.badge` becomes `badge`, so a test can
      // assert on the class the component actually names rather than on a hash.
      generateScopedName: "[name]__[local]",
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    // CSS is processed, not stubbed: the CSS Modules flavor needs its class
    // names resolved to assert on them.
    css: true,
  },
});
