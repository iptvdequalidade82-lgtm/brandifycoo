// Fonte única do JSON-LD do site. Usada pelo SeoHead (navegador) e pelo scripts/build-seo.mjs (HTML estático).
// Regras (Google Search Central): só o que está visível ou é dado real da empresa; sem AggregateRating/Review;
// sem FAQPage (o Google deixou de exibir esse resultado em 2026); WebSite só na home; BreadcrumbList nas internas.

/**
 * @param {string} path rota normalizada ("/" ou "/sem-barra-final")
 * @param {{ title: string, description: string, type: string, serviceType?: string, breadcrumb?: string, index?: boolean } | undefined} page
 * @param {{ origin: string, organization: Record<string, unknown> }} ctx
 */
export function buildStructuredData(path, page, ctx) {
  if (!page || page.index === false) return null;
  const { origin } = ctx;
  const orgId = origin + "/#organizacao";
  const organization = {
    "@type": "Organization",
    "@id": orgId,
    url: origin + "/",
    ...ctx.organization,
  };

  if (path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "WebSite",
          "@id": origin + "/#website",
          name: "Brandify",
          url: origin + "/",
          inLanguage: "pt-BR",
          publisher: { "@id": orgId },
        },
      ],
    };
  }

  const graph = [organization];
  if (page.type === "service") {
    graph.push({
      "@type": "Service",
      "@id": origin + path + "#servico",
      name: page.serviceType,
      serviceType: page.serviceType,
      description: page.description,
      url: origin + path,
      provider: { "@id": orgId },
      areaServed: ctx.organization.areaServed,
    });
  }
  if (page.breadcrumb) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: page.breadcrumb, item: origin + path },
      ],
    });
  }
  return graph.length > 1 ? { "@context": "https://schema.org", "@graph": graph } : null;
}
