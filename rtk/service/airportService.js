import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const airportApi = createApi({
  reducerPath: "airportApi",
  tagTypes: ["getAllAirportData"],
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
    getAirportPriceList: builder.query({
      query: () => ({
        url: "/api/v1/airport",
        method: "GET",
      }),
      providesTags: ["getAllAirportData"],
    }),

    getWebAirportPriceList: builder.query({
      query: () => ({
        url: "/api/v1/airport",
        method: "GET",
      }),
      providesTags: ["getAllAirportData"],
    }),

    createAirportPrice: builder.mutation({
      query: (body) => ({
        url: "/api/v1/airport",
        method: "POST",
        body,
      }),
      invalidatesTags: ["getAllAirportData"],
    }),

    updateAirportPrice: builder.mutation({
      query: ({ updateId, formData }) => ({
        url: `/api/v1/airport/${updateId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["getAllAirportData"],
    }),

    deleteAirportPrice: builder.mutation({
      query: (id) => ({
        url: `/api/v1/airport/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["getAllAirportData"],
    }),
  }),
});
export const {
  useGetAirportPriceListQuery,
  useGetWebAirportPriceListQuery,
  useCreateAirportPriceMutation,
  useUpdateAirportPriceMutation,
  useDeleteAirportPriceMutation,
} = airportApi;
