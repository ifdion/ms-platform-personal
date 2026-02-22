import { Query, SearchSuggestionUrlRequest } from "../codegen/core-gql";
import { PORTAL_ID } from "./constant";
import { coreQuery } from "./helper";

const defaultQuery = `
query GetSearchSuggestionLocationByURL ($request: SearchSuggestionUrlRequest) {
    GetSearchSuggestionLocationByURL (request: $request) {
        suggestionResult {
            uuid
            kind
            label
            originId
            name
            text
            title
            subTitle
            weight
            url
            level
            attributes {
                poiType
            }
            province {
                id
                name
                label
                latitude
                longitude
            }
            city {
                id
                name
                label
                latitude
                longitude
            }
            district {
                id
                name
                label
                latitude
                longitude
            }
            propertyType
            portalId
            locationType
            building {
                id
                name
                label
                latitude
                longitude
            }
            image
            price {
                name
                label
                value
                formattedValue
            }
            iconId
            propertyCounts
            primaryPropertyCounts
            latitude
            longitude
            parents {
                district {
                    id
                    name
                }
                city {
                    id
                    name
                }
            }
            marketerType {
                id
                value
            }
        }
    }
}
`;

const defaultRequest: Partial<SearchSuggestionUrlRequest> = {
  portalId: PORTAL_ID,
};

export const getSearchSuggestionLocationByURL = async (urls: string[]) => {
  const result = (await coreQuery({
    request: { ...defaultRequest, urls },
    query: defaultQuery,
  })) as { data: { data: Query } };

  return result.data.data.GetSearchSuggestionLocationByURL?.suggestionResult;
};
