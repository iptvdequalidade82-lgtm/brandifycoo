export type SeoPage = {
  title: string;
  description: string;
  type: "website" | "service" | "legal";
  serviceType?: string;
  breadcrumb?: string;
  index?: boolean;
};

export function buildStructuredData(
  path: string,
  page: SeoPage | undefined,
  ctx: { origin: string; organization: Record<string, unknown> },
): Record<string, unknown> | null;
