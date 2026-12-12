import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ravithapa.com",
  trailingSlash: "always",
  integrations: [sitemap()],
  // strict CSP later, so no inline styles or scripts
  build: { inlineStylesheets: "never" },
  // prism uses classes, shiki needs inline styles
  markdown: { syntaxHighlight: "prism" },
  vite: { build: { assetsInlineLimit: 0 } },
});
