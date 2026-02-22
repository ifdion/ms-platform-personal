import { getProject } from "@/module/ms-cms/getProject";

const DEFAULT_ROBOTS = "User-agent: *\nAllow: /";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ domain: string }> },
) {
  const { domain } = await params;

  const project = await getProject(domain);

  const base = project?.robots?.trim() || DEFAULT_ROBOTS;
  const body = `${base}\nSitemap: https://${domain}/sitemap.xml\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
