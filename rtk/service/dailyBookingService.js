import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const dailyBookingApi = createApi({
  reducerPath: "dailyBookingApi",
  tagTypes: ["dailyBookingList"],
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
    getDailyBookingList: builder.query({
      query: () => ({
        url: "/api/v1/daily-booking",
        method: "GET",
      }),
      providesTags: ["dailyBookingList"],
    }),

    createDailyBooking: builder.mutation({
      query: (body) => ({
        url: "/api/v1/daily-booking",
        method: "POST",
        body,
      }),
    }),

    deleteDailyBooking: builder.mutation({
      query: (id) => ({
        url: `/api/v1/daily-booking/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["dailyBookingList"],
    }),
  }),
});
export const {
  useGetDailyBookingListQuery,
  useCreateDailyBookingMutation,
  useDeleteDailyBookingMutation,
} = dailyBookingApi;
