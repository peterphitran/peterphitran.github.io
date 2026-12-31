import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://petertran.xyz",
  base: "/",
  redirects: {
    "/blog/platonic-graph-jepa": "/blog/text-to-edge-jepa/",
  },
  markdown: {
    shikiConfig: { theme: "github-light" },
  },
});
