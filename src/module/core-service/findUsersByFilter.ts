import {
  EnumUserType,
  FindUserByFiltersRequest,
  Query,
} from "../codegen/core-gql";
import { PORTAL_ID } from "./constant";
import { coreQuery } from "./helper";

const defaultQuery = `
query FindUserByFilters($request: FindUserByFiltersRequest) {
  FindUserByFilters(request: $request) {
    paginationResponse {
      page
      pageSize
      totalCount
      pageCount
    }
    users {
      uuid
      originId
      name
      alias
      userType
      totalListing
      description
      url
      medias {
        mediaType
        mediaTypeId
        count
        mediaInfo {
          mediaUrl
          thumbnailUrl
          formatUrl
        }
      }
      contacts {
        contactType
        value
      }
      organization {
        uuid
        name
        originId
        medias {
          mediaType
          mediaTypeId
          count
          mediaInfo {
            mediaUrl
            thumbnailUrl
            formatUrl
          }
        }
      }
      marketerType {
        id
        value
      }
      subscription {
        subscriptionTierId
        status
      }
    }
  }
}
`;

const defaultRequest: Partial<FindUserByFiltersRequest> = {
  portalId: PORTAL_ID,
  userTypes: [EnumUserType.Agent],
  paginationRequest: {
    page: 1,
    pageSize: 20,
  },
};

export const findUsersByFilter = async (
  request: Partial<FindUserByFiltersRequest>,
) => {
  const result = (await coreQuery({
    request: { ...defaultRequest, ...request },
    query: defaultQuery,
  })) as { data: { data: Query } };

  return result.data.data.FindUserByFilters;
};
