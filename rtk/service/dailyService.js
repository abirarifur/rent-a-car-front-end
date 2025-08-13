import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const dailyPriceApi = createApi({
  reducerPath: "dailyPriceApi",
  tagTypes: ["getAllDaily"],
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
    getDailyPriceList: builder.query({
      query: () => ({
        url: "/api/v1/daily-price",
        method: "GET",
      }),
      providesTags: ["getAllDaily"],
    }),

    getWebDailyPriceList: builder.query({
      query: () => ({
        url: "/api/v1/daily-price",
        method: "GET",
      }),
      providesTags: ["getAllDaily"],
    }),

    createDailyPrice: builder.mutation({
      query: (body) => ({
        url: "/api/v1/daily-price",
        method: "POST",
        body,
      }),
      invalidatesTags: ["getAllDaily"],
    }),

    updateDailyPrice: builder.mutation({
      query: ({ updateId, formData }) => ({
        url: `/api/v1/daily-price/${updateId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["getAllDaily"],
    }),

    deleteDailyPrice: builder.mutation({
      query: (id) => ({
        url: `/api/v1/daily-price/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["getAllDaily"],
    }),
  }),
});
export const {
  useGetDailyPriceListQuery,
  useGetWebDailyPriceListQuery,
  useCreateDailyPriceMutation,
  useUpdateDailyPriceMutation,
  useDeleteDailyPriceMutation,
} = dailyPriceApi;
