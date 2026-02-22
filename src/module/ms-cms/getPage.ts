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
          ... on ComponentSectionsRegisterForm {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsAgentArchive {
            id
            title
            subTitle
            description
            hasSchema
            design {
              template
              color
            }
          }
          ... on ComponentSectionsAgentArchiveFilter {
            id
            design {
              template
              color
            }
          }
          ... on ComponentSectionsAgentProfile {
            id
            design {
              template
              color
            }
          }
          ... on ComponentSectionsAgentRegistration {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsModal {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsModalEnquiry {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsMortgageCalculator {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsPropertyArchive {
            id
            title
            subTitle
            description
            hasSchema
            design {
              template
              color
            }
          }
          ... on ComponentSectionsPropertyArchiveFilter {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsPropertyArchiveInternalLinks {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsPropertyDetail {
            id
            design {
              template
              color
            }
          }
          ... on ComponentSectionsPropertyGallery {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsSubUnits {
            id
            title
            subTitle
            description
            design {
              template
              color
            }
          }
          ... on ComponentSectionsHtmlContent {
            id
            title
            content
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

  return result.data.data.pages?.[0] || null;
}
