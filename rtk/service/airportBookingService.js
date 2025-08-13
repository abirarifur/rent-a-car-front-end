import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const airportBookingApi = createApi({
  reducerPath: "airportBookingApi",
  tagTypes: ["airportBookingList"],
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
    getAirportBookingList: builder.query({
      query: () => ({
        url: "/api/v1/airport-booking",
        method: "GET",
      }),
      providesTags: ["airportBookingList"],
    }),

    createAirportBooking: builder.mutation({
      query: (body) => ({
        url: "/api/v1/airport-booking",
        method: "POST",
        body,
      }),
    }),

    deleteAirportBooking: builder.mutation({
      query: (id) => ({
        url: `/api/v1/airport-booking/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["airportBookingList"],
    }),
  }),
});
export const {
  useGetAirportBookingListQuery,
  useCreateAirportBookingMutation,
  useDeleteAirportBookingMutation,
} = airportBookingApi;
