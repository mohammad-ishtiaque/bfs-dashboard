import { baseApi } from "../../api";

export const privacyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPrivacy: builder.query({
      query: () => "/legal-content/privacy-policy",
      providesTags: ["Privacy"],
    }),
    updatePrivacy: builder.mutation({
      query: (body: { content: string }) => ({
        url: "/legal-content",
        method: "PATCH",
        body: { type: "privacy_policy", content: body.content },
      }),
      invalidatesTags: ["Privacy"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetPrivacyQuery, useUpdatePrivacyMutation } = privacyApi;
