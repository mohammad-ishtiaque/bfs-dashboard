import { baseApi } from "../api";

export const postApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query<any, void>({
      query: () => "/posts",
      providesTags: ["Post"],
    }),
    getPostById: builder.query<any, string>({
      query: (id) => `/posts/${id}`,
      providesTags: ["Post"],
    }),
    deletePost: builder.mutation<any, string>({
      query: (id) => ({
        url: `/posts/${id}/admin`,
        method: "DELETE",
      }),
      invalidatesTags: ["Post"],
    }),
  }),
});

export const { useGetPostsQuery, useGetPostByIdQuery, useDeletePostMutation } =
  postApi;
