export type QueryParams = {
  request: Record<string, unknown>;
  query: string;
  headers?: Record<string, string>;
};

export type MutationParams = QueryParams & {
  input: Record<string, unknown>;
  operationName: string;
};

export const mutationGraphqlAsPost =
  (url: string, defaultHeader: Record<string, string> = {}) =>
  async ({
    request,
    query,
    operationName,
    headers = {},
    input,
  }: MutationParams): Promise<unknown> => {
    const finalHeaders = {
      ...defaultHeader,
      ...headers,
    };

    return fetch(url, {
      method: "POST",
      headers: finalHeaders,
      body: JSON.stringify({
        operationName,
        query,
        variables: {
          request,
          input,
        },
      }),
      cache: "no-store",
    }).then(async (res) => {
      const httpStatus = res.status;
      const data = await res.json();
      return { data, httpStatus };
    });
  };

export const queryGraphqlAsPost =
  (url: string, defaultHeader: Record<string, string> = {}) =>
  async ({ request, query, headers = {} }: QueryParams): Promise<unknown> => {
    const finalHeaders = {
      ...defaultHeader,
      ...headers,
    };

    return fetch(url, {
      method: "POST",
      headers: finalHeaders,
      body: JSON.stringify({
        query,
        variables: {
          request,
        },
      }),
      cache: "no-store",
    }).then(async (res) => {
      const httpStatus = res.status;
      const data = await res.json();
      return { data, httpStatus };
    });
  };
