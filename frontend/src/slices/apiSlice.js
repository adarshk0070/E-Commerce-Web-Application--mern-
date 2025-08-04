import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../constants";

export const apiSlice = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include", // This ensures cookies are sent with requests
  }),
  tagTypes: ["User", "Product", "Order"],
  endpoints: (builder) => ({}),
});
