import {
  EnumUserType,
  GetUserByOriginIdRequest,
  Query,
} from "../codegen/core-gql";
import { coreQuery } from "./helper";

const defaultQuery = `
query GetUserByOriginID($request: GetUserByOriginIDRequest) {
  GetUserByOriginID(Request: $request) {
    user {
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

export const getUserByOriginId = async (
  originId: string,
  userType: EnumUserType = EnumUserType.Agent,
) => {
  const request: GetUserByOriginIdRequest = { originId, userType };

  const result = (await coreQuery({ request, query: defaultQuery })) as {
    data: { data: Query };
  };

  return result.data.data.GetUserByOriginID?.user;
};
