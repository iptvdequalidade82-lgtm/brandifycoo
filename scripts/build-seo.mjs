import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { buildStructuredData } from "../src/data/structured-data.js";

const origin = "https://brandifycoo.com.br";
const pages = JSON.parse(readFileSync("src/data/seo-pages.json", "utf8"));
// Dados da empresa: fonte única em src/data/organization.json (também usada pelo SeoHead).
const organization = JSON.parse(readFileSync("src/data/organization.json", "utf8"));
// Rotas internas: recebem HTML estático com noindex (o Google pode pular o JS quando já vê noindex no HTML original).
const privateRoutes = JSON.parse(readFileSync("src/data/seo-private-routes.json", "utf8"));
const base = readFileSync("dist/index.html", "utf8");
const escape = s => String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");

function setMeta(html, attr, key, value) {
  const needle = new RegExp("(<meta " + attr + '="' + key + '" content=")[^"]*(")');
  if (!needle.test(html)) throw new Error("Missing head tag " + key);
  return html.replace(needle, (_, start, end) => start + escape(value) + end);
}

function setJsonLd(html, data) {
  const jsonLd = data
    ? '<script id="brandify-structured-data" type="application/ld+json">' +
      JSON.stringify(data).replace(/</g, "\\u003c") + '</script>'
    : "";
  return html.replace(/<script id="brandify-structured-data"[^>]*>[\s\S]*?<\/script>/, jsonLd);
}

function generate(path, meta) {
  let html = base;
  const url = origin + path;
  const indexable = meta.index !== false;
  html = html.replace(/<title>[^<]*<\/title>/, "<title>" + escape(meta.title) + "</title>");
  const fields = [
    ["name", "description", meta.description],
    ["property", "og:title", meta.title],
    ["property", "og:description", meta.description],
    ["property", "og:url", url],
    ["name", "twitter:title", meta.title],
    ["name", "twitter:description", meta.description]
  ];
  for (const [attr, key, value] of fields) html = setMeta(html, attr, key, value);
  if (indexable) {
    html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, '<link rel="canonical" href="' + url + '" />');
  } else {
    html = html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "");
    html = setMeta(html, "name", "robots", "noindex, follow");
  }
  html = setJsonLd(html, buildStructuredData(path, meta, { origin, organization }));
  // Home: o pôster do símbolo 3D é a maior imagem da 1ª tela → baixa junto com o JS (não depois dele).
  if (path === "/" && heroPoster) {
    html = html.replace("</head>", '  <link rel="preload" as="image" type="image/webp" href="/assets/' + heroPoster + '" fetchpriority="high" />\n  </head>');
  }
  return html;
}

function generatePrivate() {
  let html = base;
  html = html.replace(/<title>[^<]*<\/title>/, "<title>Área interna | Brandify</title>");
  html = setMeta(html, "name", "description", "Área interna da Brandify.");
  html = setMeta(html, "name", "robots", "noindex, nofollow, noarchive");
  html = html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "");
  return setJsonLd(html, null);
}

const heroPoster = readdirSync("dist/assets").find((f) => /^brandmark3d-poster-.*\.webp$/.test(f));

function write(path, html) {
  const dest = path === "/" ? "dist/index.html" : "dist/" + path.slice(1) + "/index.html";
  if (path !== "/") mkdirSync("dist/" + path.slice(1), { recursive: true });
  writeFileSync(dest, html, "utf8");
}

const routes = Object.entries(pages);
for (const [path, meta] of routes) {
  if (meta.title.length > 64 || meta.description.length > 160) throw new Error("Invalid SEO metadata " + path);
  write(path, generate(path, meta));
}
const privateHtml = generatePrivate();
for (const path of privateRoutes) {
  if (pages[path]) throw new Error("Route is both public and private: " + path);
  write(path, privateHtml);
}
// O sitemap também sai do plugin do vite.config.ts (para funcionar com "vite build" puro); aqui ele é regravado igual.
const indexed = routes.filter(([, meta]) => meta.index !== false);
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  indexed.map(([path]) => '  <url><loc>' + origin + path + '</loc></url>').join('\n') +
  '\n</urlset>\n';
writeFileSync("dist/sitemap.xml", xml, "utf8");
console.log("[SEO] " + routes.length + " public heads, " + privateRoutes.length + " noindex heads, sitemap with " + indexed.length + " URLs.");
