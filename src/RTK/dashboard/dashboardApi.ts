import { baseApi } from "../api";

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<any, void>({
      query: () => "/dashboard",
    }),
  }),
});

export const { useGetDashboardQuery } = dashboardApi;