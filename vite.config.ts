import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { readFileSync } from "fs";
import type { Plugin } from "vite";

/** Pré-carrega as fontes do hero (marca, H1 em DM Sans 500 e texto de apoio) para o título não pular quando a fonte chega (CLS). */
function brandifyFontPreload(): Plugin {
  const wanted = [/^assets\/barlow-condensed-latin-800-normal-.*\.woff2$/, /^assets\/instrument-serif-latin-400-italic-.*\.woff2$/, /^assets\/dm-sans-latin-400-normal-.*\.woff2$/, /^assets\/dm-sans-latin-500-normal-.*\.woff2$/];
  return {
    name: "brandify-font-preload",
    apply: "build",
    transformIndexHtml(html, ctx) {
      const files = Object.keys(ctx.bundle ?? {}).filter((f) => wanted.some((re) => re.test(f)));
      return files.map((f) => ({ tag: "link", attrs: { rel: "preload", href: "/" + f, as: "font", type: "font/woff2", crossorigin: "" }, injectTo: "head" as const }));
    },
  };
}

/** Gera sitemap.xml no build a partir de src/data/seo-pages.json (mesma lista do scripts/build-seo.mjs). */
function brandifySitemap(): Plugin {
  const origin = "https://brandifycoo.com.br";
  return {
    name: "brandify-sitemap",
    apply: "build",
    generateBundle() {
      const pages = JSON.parse(readFileSync(path.resolve(__dirname, "src/data/seo-pages.json"), "utf8")) as Record<string, { index?: boolean }>;
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        Object.keys(pages).filter((route) => pages[route].index !== false).map((route) => "  <url><loc>" + origin + route + "</loc></url>").join("\n") +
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
  plugins: [react(), brandifySitemap(), brandifyFontPreload(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
