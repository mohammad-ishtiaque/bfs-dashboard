import { baseApi } from "../../api";

export const termsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTerms: builder.query({
      query: () => "/legal-content/terms-and-conditions",
      providesTags: ["Terms"],
    }),
    updateTerms: builder.mutation({
      query: (body: { content: string }) => ({
        url: "/legal-content",
        method: "PATCH",
        body: { type: "terms_and_conditions", content: body.content },
      }),
      invalidatesTags: ["Terms"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetTermsQuery, useUpdateTermsMutation } = termsApi;
