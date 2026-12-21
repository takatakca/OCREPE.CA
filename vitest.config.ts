import { configDefaults, defineConfig } from "vitest/config";

// The archived Vite storefront has its own historical tests and fixtures.
// The active TanStack application uses the current root suite.
export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, "reference/legacy-ocrepe/**"],
  },
});
