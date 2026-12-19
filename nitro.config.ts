import { defineConfig } from "nitro";

export default defineConfig({
  compressPublicAssets: { gzip: true, brotli: true },
});
