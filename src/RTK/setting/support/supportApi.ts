import { baseApi } from "../../api";

export const supportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSupport: builder.query({
      query: () => "/contact",
      providesTags: ["Support"],
    }),
    respondToSupport: builder.mutation({
      query: ({
        id,
        status,
        adminResponse,
      }: {
        id: string;
        status: string;
        adminResponse: string;
      }) => ({
        url: `/contact/${id}`,
        method: "PATCH",
        body: { status, adminResponse },
      }),
      invalidatesTags: ["Support"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetSupportQuery, useRespondToSupportMutation } = supportApi;
