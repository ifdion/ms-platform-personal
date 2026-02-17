import { mutationGraphqlAsPost, queryGraphqlAsPost } from "../graphql-as-post";

export const cmsQuery = queryGraphqlAsPost(process.env.STRAPI_URL as string, {
  Authorization: `Bearer ${process.env.STRAPI_TOKEN}`,
  "Content-Type": "application/json",
  Pragma: "no-cache",
});

export const cmsMutation = mutationGraphqlAsPost(
  process.env.STRAPI_URL as string,
  {
    Authorization: `Bearer ${process.env.STRAPI_TOKEN}`,
    "Content-Type": "application/json",
    Pragma: "no-cache",
  },
);
