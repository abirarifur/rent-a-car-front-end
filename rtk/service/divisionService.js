import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const divisionPriceApi = createApi({
  reducerPath: "divisionPriceApi",
  tagTypes: ["getAllDivision"],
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
    getDivisionPriceList: builder.query({
      query: () => ({
        url: "/api/v1/division-price",
        method: "GET",
      }),
      providesTags: ["getAllDivision"],
    }),

    createDivisionPrice: builder.mutation({
      query: (body) => ({
        url: "/api/v1/division-price",
        method: "POST",
        body,
      }),
      invalidatesTags: ["getAllDivision"],
    }),

    updateDivisionPrice: builder.mutation({
      query: ({ updateId, formData }) => ({
        url: `/api/v1/division-price/${updateId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["getAllDivision"],
    }),

    deleteDivisionPrice: builder.mutation({
      query: (id) => ({
        url: `/api/v1/division-price/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["getAllDivision"],
    }),

    //for web divisiion serch
    getDivisionPriceSearch: builder.query({
      query: ({ division, district }) => ({
        url: `/api/v1/division-price-wise-price?division=${division}&district=${district}`,
        method: "GET",
      }),
    }),
  }),
});
export const {
  useGetDivisionPriceListQuery,
  useLazyGetDivisionPriceSearchQuery,
  useCreateDivisionPriceMutation,
  useUpdateDivisionPriceMutation,
  useDeleteDivisionPriceMutation,
} = divisionPriceApi;
