import { ProjectFiltersInput, Query } from "../codegen/ms-cms-gql";
import { cmsQuery } from "./helper";

export async function getProject(projectSlug: string) {
  const query = `
    query GetProject($request: ProjectFiltersInput!) {
      projects(filters: $request, status: PUBLISHED) {
        documentId
        name
        slug
        projectType
        robots
        organizationUuids
        createdAt
        updatedAt
        publishedAt
      }
    }
  `;

  const requestFilters: ProjectFiltersInput = {
    slug: { eq: projectSlug },
  };

  const result = (await cmsQuery({
    request: requestFilters,
    query,
  })) as { data: { data: Query } };

  return result.data.data.projects?.[0] || null;
}
