import { Query } from "../codegen/ms-cms-gql";
import { cmsQuery } from "./helper";

export type SitemapPage = {
  path: string;
  updatedAt: string | null;
};

export type ProjectSitemapData = {
  pages: SitemapPage[];
};

export async function getProjectSitemapData(
  projectSlug: string,
): Promise<ProjectSitemapData | null> {
  const query = `
    query GetProjectSitemapData($request: ProjectFiltersInput!) {
      projects(filters: $request, status: PUBLISHED) {
        pages(
          filters: {
            publishedAt: { notNull: true }
            redirectCode: { null: true }
          }
          pagination: { limit: 10000 }
        ) {
          path
          updatedAt
        }
      }
    }
  `;

  const result = (await cmsQuery({
    request: { slug: { eq: projectSlug } },
    query,
  })) as { data: { data: Query } };

  const project = result.data.data.projects?.[0];
  if (!project) return null;

  return {
    pages: (project.pages ?? [])
      .filter((p): p is NonNullable<typeof p> => p?.path != null)
      .map((p) => ({ path: p.path!, updatedAt: p.updatedAt ?? null })),
  };
}
