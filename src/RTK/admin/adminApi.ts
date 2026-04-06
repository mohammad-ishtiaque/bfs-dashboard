import { baseApi } from "../api";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdmins: builder.query({
      query: ({ page = 1, limit = 10 }) => `/admin?page=${page}&limit=${limit}`,
      providesTags: ["Admin"],
    }),
    createAdmin: builder.mutation({
      query: (body) => ({
        url: "/admin",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Admin"],
    }),
    toggleAdminStatus: builder.mutation({
      query: (id) => ({
        url: `/admin/${id}/toggle-status`,
        method: "PATCH",
      }),
      invalidatesTags: ["Admin"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetAdminsQuery,
  useCreateAdminMutation,
  useToggleAdminStatusMutation,
} = adminApi;
