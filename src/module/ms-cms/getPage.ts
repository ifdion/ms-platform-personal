import { PageFiltersInput, Query } from "../codegen/ms-cms-gql";
import { cmsQuery } from "./helper";

export async function getPage(projectSlug: string, pagePath: string) {
  const query = `
    query GetPage($request: PageFiltersInput!) {
      pages(filters: $request, status: PUBLISHED) {
        documentId
        title
        description
        path
        theme
        redirectUrl
        redirectCode
        project {
          theme
        }
        sections {
          __typename
          ... on ComponentSectionsHero {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsBlock {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsCards {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsFaq {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsEnquiryForm {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on Error {
            code
            message
          }
        }
        createdAt
        updatedAt
        publishedAt
      }
    }
  `;

  const requestFilters: PageFiltersInput = {
    path: { eq: pagePath },
    project: {
      slug: { eq: projectSlug },
    },
  };

  const result = (await cmsQuery({
    request: requestFilters,
    query,
  })) as { data: { data: Query } };

  console.debug(JSON.stringify(result, null, 2));

  return result.data.data.pages?.[0] || null;
}
