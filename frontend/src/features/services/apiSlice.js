import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import { logout } from "../auth/authSlice";
import { toast } from "react-toastify";

const rawBaseQuery = fetchBaseQuery({ baseUrl: "" });

const baseQuery = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.error?.status === 401 && api.getState().auth.userInfo) {
    api.dispatch(logout());
    toast.error("Session expired. Please log in again.");
  }
  return result;
};

export const apiSlice = createApi({
  baseQuery,
  tagTypes: ["Task", "User"],
  endpoints: () => ({}),
});
