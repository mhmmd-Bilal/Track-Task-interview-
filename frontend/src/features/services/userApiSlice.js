import { apiSlice } from "./apiSlice";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (data) => ({ url: "/api/user", method: "POST", body: data }),
    }),
    logoutUser: builder.mutation({
      query: () => ({ url: "/api/user/logout", method: "POST" }),
    }),
    getUsers: builder.query({
      query: () => "/api/user",
      providesTags: ["User"],
    }),
    addUser: builder.mutation({
      query: (data) => ({ url: "/api/user/addUser", method: "POST", body: data }),
      invalidatesTags: ["User"],
    }),
    changePassword: builder.mutation({
      query: (data) => ({ url: "/api/user/password", method: "PUT", body: data }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useLogoutUserMutation,
  useGetUsersQuery,
  useAddUserMutation,
  useChangePasswordMutation,
} = userApiSlice;
