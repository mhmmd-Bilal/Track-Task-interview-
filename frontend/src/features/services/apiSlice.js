import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import { logout } from "../auth/authSlice";

const rawBaseQuery = fetchBaseQuery({ baseUrl: "https://track-task-interview-backend.onrender.com" });

const baseQuery = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.error?.status === 401 && api.getState().auth.userInfo) {
    api.dispatch(logout());
  }
  return result;
};

export const apiSlice = createApi({
  baseQuery,
  tagTypes: ["Task", "User"],
  endpoints: () => ({}),
});
