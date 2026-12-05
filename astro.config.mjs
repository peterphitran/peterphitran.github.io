import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://petertran.xyz",
  base: "/",
  markdown: {
    shikiConfig: { theme: "github-light" },
  },
});
