import { baseApi } from "../api";

export const reportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReports: builder.query({
      query: ({ page = 1, limit = 10 }) =>
        `/reports?page=${page}&limit=${limit}`,
      providesTags: ["Report"],
    }),
    getReportById: builder.query({
      query: (id: string) => `/reports/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Report", id }],
    }),
    resolveReport: builder.mutation({
      query: ({ id, body }) => ({
        url: `/reports/${id}/status`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Report"],
    }),
    deleteReport: builder.mutation({
      query: (id) => ({
        url: `/reports/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Report"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetReportsQuery,
  useGetReportByIdQuery,
  useResolveReportMutation,
  useDeleteReportMutation,
} = reportApi;
