import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://Peter-Phi-Tran.github.io",
  base: "/",
  markdown: {
    shikiConfig: { theme: "github-light" },
  },
});
