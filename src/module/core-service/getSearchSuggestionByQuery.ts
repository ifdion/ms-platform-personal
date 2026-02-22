import { Query, SearchSuggestionQueryRequest } from "../codegen/core-gql";
import { PORTAL_ID } from "./constant";
import { coreQuery } from "./helper";

const defaultQuery = `
query GetSearchSuggestionByQuery($request: SearchSuggestionQueryRequest) {
  GetSearchSuggestionByQuery(request: $request) {
    suggestionResult {
      uuid
      kind
      label
      name
      text
      title
      subTitle
      url
      level
      locationType
      portalId
      latitude
      longitude
      province { id name label }
      city { id name label }
      district { id name label }
      propertyCounts
    }
  }
}
`;

const defaultRequest: Partial<SearchSuggestionQueryRequest> = {
  portalId: PORTAL_ID,
};

export const getSearchSuggestionByQuery = async (
  request: Partial<SearchSuggestionQueryRequest> & { query: string },
) => {
  const result = (await coreQuery({
    request: { ...defaultRequest, ...request },
    query: defaultQuery,
  })) as { data: { data: Query } };

  return result.data.data.GetSearchSuggestionByQuery;
};
