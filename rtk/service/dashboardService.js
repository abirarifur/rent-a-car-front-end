import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  tagTypes: ["getAllDashboard"],
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.API_URL,
    prepareHeaders: (headers) => {
      const token = Cookies.get("Authorization");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
        headers.set("Accept", "application/json");
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getDashboardData: builder.query({
      query: () => ({
        url: "/api/v1/dashboard",
        method: "GET",
      }),
      providesTags: ["getAllDashboard"],
    }),
  }),
});
export const { useGetDashboardDataQuery } = dashboardApi;
