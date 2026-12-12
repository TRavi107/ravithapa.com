import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ravithapa.com",
  trailingSlash: "always",
  integrations: [sitemap()],
  // strict CSP later, so no inline styles or scripts
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});
