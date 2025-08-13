import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const monthlyBookingApi = createApi({
  reducerPath: "monthlyBookingApi",
  tagTypes: ["monthlyBookingList"],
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
    getMonthlyBookingList: builder.query({
      query: () => ({
        url: "/api/v1/monthly-booking",
        method: "GET",
      }),
      providesTags: ["monthlyBookingList"],
    }),

    createMonthlyBooking: builder.mutation({
      query: (body) => ({
        url: "/api/v1/monthly-booking",
        method: "POST",
        body,
      }),
    }),

    deleteMonthlyBooking: builder.mutation({
      query: (id) => ({
        url: `/api/v1/monthly-booking/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["monthlyBookingList"],
    }),
  }),
});
export const {
  useGetMonthlyBookingListQuery,
  useCreateMonthlyBookingMutation,
  useDeleteMonthlyBookingMutation,
} = monthlyBookingApi;
