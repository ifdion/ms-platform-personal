import { getProjectSitemapData } from "@/module/ms-cms/getProjectSitemapData";

function toISODate(dateStr: string | null): string {
  if (!dateStr) return new Date().toISOString().slice(0, 10);
  return new Date(dateStr).toISOString().slice(0, 10);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ domain: string }> },
) {
  const { domain } = await params;

  const data = await getProjectSitemapData(domain);
  const pages = data?.pages ?? [];

  const urls = pages
    .map(
      ({ path, updatedAt }) =>
        `  <url>\n    <loc>https://${domain}${path}</loc>\n    <lastmod>${toISODate(updatedAt)}</lastmod>\n  </url>`,
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
