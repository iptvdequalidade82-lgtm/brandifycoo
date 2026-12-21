import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import seoPages from "@/data/seo-pages.json";
import organization from "@/data/organization.json";
import { buildStructuredData, type SeoPage } from "@/data/structured-data.js";

const SITE_ORIGIN = "https://brandifycoo.com.br";
const pages = seoPages as Record<string, SeoPage>;

function getOrCreateMeta(attribute: "name" | "property", key: string) {
  let el = document.head.querySelector<HTMLMetaElement>('meta[' + attribute + '="' + key + '"]');
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.append(el);
  }
  return el;
}

/** Route-aware metadata: no invented ratings, reviews, or FAQ rich-result claims. */
export default function SeoHead() {
  const location = useLocation();
  useEffect(() => {
    const pathname = location.pathname.length > 1
      ? location.pathname.replace(/\/+$/, "")
      : "/";
    const page = pages[pathname];
    // /links (bio do Instagram) tem título próprio, mas fica fora do índice e do sitemap.
    const indexable = !!page && page.index !== false;
    const canonical = indexable ? SITE_ORIGIN + pathname : null;

    document.documentElement.lang = "pt-BR";
    document.title = page?.title ?? "Página não indexável | Brandify";
    getOrCreateMeta("name", "description").content = page?.description ?? "Área interna ou página não encontrada.";
    getOrCreateMeta("name", "robots").content = indexable
      ? "index, follow, max-image-preview:large"
      : page ? "noindex, follow" : "noindex, nofollow, noarchive";

    const canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      const link = canonicalEl ?? document.createElement("link");
      link.rel = "canonical";
      link.href = canonical;
      if (!canonicalEl) document.head.append(link);
    } else canonicalEl?.remove();

    getOrCreateMeta("property", "og:type").content = "website";
    getOrCreateMeta("property", "og:title").content = page?.title ?? "Brandify";
    getOrCreateMeta("property", "og:description").content = page?.description ?? "";
    getOrCreateMeta("property", "og:url").content = page ? SITE_ORIGIN + pathname : SITE_ORIGIN + "/";
    getOrCreateMeta("name", "twitter:card").content = "summary_large_image";
    getOrCreateMeta("name", "twitter:title").content = page?.title ?? "Brandify";
    getOrCreateMeta("name", "twitter:description").content = page?.description ?? "";

    const schema = buildStructuredData(pathname, page, { origin: SITE_ORIGIN, organization });
    const script = document.head.querySelector<HTMLScriptElement>("#brandify-structured-data");
    if (schema) {
      const el = script ?? document.createElement("script");
      el.id = "brandify-structured-data";
      el.type = "application/ld+json";
      el.textContent = JSON.stringify(schema);
      if (!script) document.head.append(el);
    } else script?.remove();
  }, [location.pathname]);

  return null;
}
