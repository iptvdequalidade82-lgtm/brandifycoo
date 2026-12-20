import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { readFileSync } from "fs";
import type { Plugin } from "vite";

/** Gera sitemap.xml no build a partir de src/data/seo-pages.json (mesma lista do scripts/build-seo.mjs). */
function brandifySitemap(): Plugin {
  const origin = "https://brandifycoo.com.br";
  return {
    name: "brandify-sitemap",
    apply: "build",
    generateBundle() {
      const pages = JSON.parse(readFileSync(path.resolve(__dirname, "src/data/seo-pages.json"), "utf8")) as Record<string, unknown>;
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        Object.keys(pages).map((route) => "  <url><loc>" + origin + route + "</loc></url>").join("\n") +
        "\n</urlset>\n";
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: xml });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), brandifySitemap(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
