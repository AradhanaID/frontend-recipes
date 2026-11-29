import { defineConfig } from "vitest/config";

// The docs app's build-time code reaches the page through
// `dangerouslySetInnerHTML`, so that is what is tested.
export default defineConfig({
  test: {
    environment: "node",
    include: ["lib/**/*.spec.ts", "components/**/*.spec.ts"],
  },
});
