import { readFileSync, existsSync } from "node:fs";

const origin = "https://brandifycoo.com.br";
const pages = JSON.parse(readFileSync("src/data/seo-pages.json", "utf8"));
const privateRoutes = JSON.parse(readFileSync("src/data/seo-private-routes.json", "utf8"));
const organization = JSON.parse(readFileSync("src/data/organization.json", "utf8"));
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
const robots = readFileSync("dist/robots.txt", "utf8");

function assert(ok, message) {
  if (!ok) throw new Error("[SEO check] " + message);
}
const fileFor = (path) => (path === "/" ? "dist/index.html" : "dist/" + path.slice(1) + "/index.html");
const attr = (html, re) => (html.match(re) ?? [])[1];
const distFile = (url) => "dist" + new URL(url).pathname;

function imageSize(file) {
  const b = readFileSync(file);
  if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length; ) {
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  }
  throw new Error("Unknown image format " + file);
}

/** Percorre o JSON-LD inteiro: tipos proibidos (avaliações inventadas, FAQ sem rich result) e @id soltos. */
function walk(node, visit) {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, visit));
  if (node && typeof node === "object") {
    visit(node);
    Object.values(node).forEach((v) => walk(v, visit));
  }
}
const forbidden = ["AggregateRating", "Review", "FAQPage", "Rating"];

// robots.txt e sitemap
assert(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'), "Invalid or missing sitemap root");
assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"), "Sitemap not declared in robots.txt");
for (const path of privateRoutes) {
  // O noindex só vale se o robô puder rastrear a página (Google Search Central, block-indexing).
  assert(!robots.split("\n").some((l) => /^Disallow:/i.test(l) && path.startsWith(l.split(":")[1].trim()) && l.split(":")[1].trim() !== ""),
    "robots.txt blocks a noindex route: " + path);
}
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) assert(loc.startsWith(origin + "/"), "Sitemap URL not absolute on canonical origin: " + loc);

// Imagem de compartilhamento e logo
const base = readFileSync("dist/index.html", "utf8");
const ogImage = attr(base, /property="og:image" content="([^"]+)"/);
assert(ogImage && ogImage.startsWith(origin + "/"), "og:image must be absolute on " + origin);
assert(existsSync(distFile(ogImage)), "og:image file missing in dist: " + ogImage);
const og = imageSize(distFile(ogImage));
assert(og.w === 1200 && og.h === 630, "og:image must be 1200x630, got " + og.w + "x" + og.h);
assert(attr(base, /property="og:image:width" content="(\d+)"/) === "1200", "og:image:width");
assert(attr(base, /property="og:image:height" content="(\d+)"/) === "630", "og:image:height");
const logoUrl = organization.logo?.url;
assert(logoUrl && existsSync(distFile(logoUrl)), "Organization logo file missing: " + logoUrl);
const logo = imageSize(distFile(logoUrl));
assert(logo.w >= 112 && logo.h >= 112, "Logo smaller than 112x112 (Google Organization guideline)");
assert(logo.w === organization.logo.width && logo.h === organization.logo.height, "Logo width/height in JSON-LD do not match file");

// Páginas públicas
const titles = new Set();
const descriptions = new Set();
let indexedCount = 0;
for (const [path, page] of Object.entries(pages)) {
  const html = readFileSync(fileFor(path), "utf8");
  const canonical = origin + path;
  const indexable = page.index !== false;
  assert(html.includes('<html lang="pt-BR"'), "html lang pt-BR missing on " + path);
  assert(html.includes("<title>" + page.title + "</title>"), "Wrong title for " + path);
  assert(html.includes('content="' + page.description + '"'), "Wrong description for " + path);
  assert(!titles.has(page.title), "Duplicate title: " + page.title);
  assert(!descriptions.has(page.description), "Duplicate description on " + path);
  titles.add(page.title);
  descriptions.add(page.description);
  assert(html.includes('property="og:url" content="' + canonical + '"'), "Wrong Open Graph URL for " + path);

  const match = html.match(/<script id="brandify-structured-data" type="application\/ld\+json">\s*([\s\S]*?)<\/script>/);
  if (!indexable) {
    assert(html.includes('name="robots" content="noindex'), "Expected noindex on " + path);
    assert(!html.includes('rel="canonical"'), "noindex page must not declare canonical: " + path);
    assert(!sitemap.includes("<loc>" + canonical + "</loc>"), "noindex page in sitemap: " + path);
    assert(!match, "noindex page with structured data: " + path);
    continue;
  }
  indexedCount++;
  assert(html.includes('<link rel="canonical" href="' + canonical + '"'), "Wrong canonical for " + path);
  assert(sitemap.includes("<loc>" + canonical + "</loc>"), "Route absent from sitemap: " + path);
  assert(!html.includes('name="robots" content="noindex'), "Public page marked noindex: " + path);

  assert(match, "Structured data missing on " + path);
  const parsed = JSON.parse(match[1]);
  assert(parsed["@context"] === "https://schema.org", "Wrong @context on " + path);
  const graph = parsed["@graph"];
  const types = graph.map((node) => node["@type"]);
  const ids = new Set(graph.map((n) => n["@id"]).filter(Boolean));
  walk(parsed, (n) => {
    assert(!forbidden.includes(n["@type"]), "Forbidden schema type " + n["@type"] + " on " + path);
    if (n["@id"] && Object.keys(n).length === 1) assert(ids.has(n["@id"]), "Dangling @id " + n["@id"] + " on " + path);
  });
  const org = graph.find((n) => n["@type"] === "Organization");
  assert(org, "Organization schema missing: " + path);
  for (const key of ["name", "url", "logo", "email", "telephone", "address", "areaServed", "sameAs"]) {
    assert(org[key], "Organization." + key + " missing on " + path);
  }
  assert(/^\+55\d{10,11}$/.test(org.telephone), "Telephone must be E.164 (+55...) on " + path);
  assert(!org.address.streetAddress, "streetAddress must stay out (no public street address)");
  if (path === "/") {
    assert(types.includes("WebSite"), "WebSite schema missing on home");
  } else {
    assert(!types.includes("WebSite"), "WebSite schema belongs only to the home page: " + path);
    const crumbs = graph.find((n) => n["@type"] === "BreadcrumbList");
    assert(crumbs, "Breadcrumb schema missing: " + path);
    crumbs.itemListElement.forEach((item, i) => {
      assert(item.position === i + 1, "Breadcrumb positions out of order on " + path);
      assert(item.name && item.item?.startsWith(origin + "/"), "Breadcrumb item must have name and absolute URL on " + path);
    });
    assert(crumbs.itemListElement.at(-1).item === canonical, "Last breadcrumb must be the page itself: " + path);
  }
  if (page.type === "service") assert(types.includes("Service"), "Service schema missing: " + path);
}
assert(indexedCount >= 8, "Missing SEO route");
assert(locs.length === indexedCount, "Sitemap URL count does not match indexable routes");

// Rotas internas: HTML estático com noindex, sem canonical e sem JSON-LD
for (const path of privateRoutes) {
  const html = readFileSync(fileFor(path), "utf8");
  assert(html.includes('name="robots" content="noindex, nofollow'), "Private route without noindex: " + path);
  assert(!html.includes('rel="canonical"'), "Private route with canonical: " + path);
  assert(!html.includes("application/ld+json"), "Private route with structured data: " + path);
  assert(!sitemap.includes(origin + path + "<"), "Private route in sitemap: " + path);
}

// llms.txt: começa com H1, sem preço
const llms = readFileSync("dist/llms.txt", "utf8");
assert(llms.startsWith("# Brandify\n"), "llms.txt must start with an H1");
assert(!/R\$\s?\d/.test(llms), "llms.txt must not show prices");

console.log("[SEO] Passed: " + indexedCount + " indexable routes, " + privateRoutes.length + " noindex routes, og:image " + og.w + "x" + og.h + ", JSON-LD parsed and checked.");
