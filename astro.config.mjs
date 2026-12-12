import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ravithapa.com",
  trailingSlash: "always",
  // strict CSP later, so no inline styles
  build: { inlineStylesheets: "never" },
});
