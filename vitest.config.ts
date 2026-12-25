import { configDefaults, defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

// Archived storefront tests require their original Vite root and fixtures.
// Keep them separate from the active TanStack test suite.
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    exclude: [...configDefaults.exclude, "reference/legacy-ocrepe/**", "scripts/e2e/**"],
  },
});
