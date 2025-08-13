import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const packageBookingApi = createApi({
  reducerPath: "packageBookingApi",
  tagTypes: ["packageBookingList"],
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
    getPackageBookingList: builder.query({
      query: () => ({
        url: "/api/v1/package-booking",
        method: "GET",
      }),
      providesTags: ["packageBookingList"],
    }),

    createPackageBooking: builder.mutation({
      query: (body) => ({
        url: "/api/v1/package-booking",
        method: "POST",
        body,
      }),
    }),

    deletePackageBooking: builder.mutation({
      query: (id) => ({
        url: `/api/v1/package-booking/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["packageBookingList"],
    }),
  }),
});
export const {
  useGetPackageBookingListQuery,
  useCreatePackageBookingMutation,
  useDeletePackageBookingMutation,
} = packageBookingApi;
