import { mutationGraphqlAsPost, queryGraphqlAsPost } from "../graphql-as-post";

export const coreQuery = queryGraphqlAsPost(
  process.env.CORE_SERVICE_GRAPHQL_URL as string,
  {
    "Accept-Language": "id",
    "Content-Type": "application/json",
    Pragma: "no-cache",
    "X-Client": process.env.CORE_SERVICE_GRAPHQL_X_CLIENT as string,
  },
);

export const coreMutation = mutationGraphqlAsPost(
  process.env.CORE_SERVICE_GRAPHQL_URL as string,
  {
    "Accept-Language": "id",
    "Content-Type": "application/json",
    Pragma: "no-cache",
    "X-Client": process.env.CORE_SERVICE_GRAPHQL_X_CLIENT as string,
  },
);
