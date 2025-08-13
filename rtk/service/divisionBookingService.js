import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const divisionBookingApi = createApi({
  reducerPath: "divisionBookingApi",
  tagTypes: ["divisionBookingList"],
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
    getDivisionBookingList: builder.query({
      query: () => ({
        url: "/api/v1/division-booking",
        method: "GET",
      }),
      providesTags: ["divisionBookingList"],
    }),

    createDivisionBooking: builder.mutation({
      query: (body) => ({
        url: "/api/v1/division-booking",
        method: "POST",
        body,
      }),
    }),

    deleteDivisionBooking: builder.mutation({
      query: (id) => ({
        url: `/api/v1/division-booking/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["divisionBookingList"],
    }),
  }),
});
export const {
  useGetDivisionBookingListQuery,
  useCreateDivisionBookingMutation,
  useDeleteDivisionBookingMutation,
} = divisionBookingApi;
