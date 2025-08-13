import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const monthlyPriceApi = createApi({
  reducerPath: "monthlyPriceApi",
  tagTypes: ["getAllMonthly"],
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
    getMonthlyPriceList: builder.query({
      query: () => ({
        url: "/api/v1/monthly-price",
        method: "GET",
      }),
      providesTags: ["getAllMonthly"],
    }),
    getWebMonthlyPriceList: builder.query({
      query: () => ({
        url: "/api/v1/monthly-price",
        method: "GET",
      }),
      providesTags: ["getAllMonthly"],
    }),

    createMonthlyPrice: builder.mutation({
      query: (body) => ({
        url: "/api/v1/monthly-price",
        method: "POST",
        body,
      }),
      invalidatesTags: ["getAllMonthly"],
    }),

    updateMonthlyPrice: builder.mutation({
      query: ({ updateId, formData }) => ({
        url: `/api/v1/monthly-price/${updateId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["getAllMonthly"],
    }),

    deleteMonthlyPrice: builder.mutation({
      query: (id) => ({
        url: `/api/v1/monthly-price/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["getAllMonthly"],
    }),
  }),
});
export const {
  useGetMonthlyPriceListQuery,
  useGetWebMonthlyPriceListQuery,
  useCreateMonthlyPriceMutation,
  useUpdateMonthlyPriceMutation,
  useDeleteMonthlyPriceMutation,
} = monthlyPriceApi;
