import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const carTypeApi = createApi({
  reducerPath: "carTypeApi",
  tagTypes: ["carTypeList"],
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
    getCarTypeList: builder.query({
      query: () => ({
        url: "/api/v1/car-type",
        method: "GET",
      }),
      providesTags: ["carTypeList"],
    }),

    getWebCarTypeList: builder.query({
      query: () => ({
        url: "/api/v1/car-type",
        method: "GET",
      }),
    }),

    createCarType: builder.mutation({
      query: (data) => ({
        url: "/api/v1/car-type",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["carTypeList"],
    }),

    uploadImage: builder.mutation({
      query: (data) => ({
        url: "/api/v1/image-upload",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["carTypeList"],
    }),

    updateCarType: builder.mutation({
      query: ({ updateId, form }) => ({
        url: `/api/v1/car-type/${updateId}`,
        method: "POST",
        body: form,
      }),
      invalidatesTags: ["carTypeList"],
    }),

    deleteCarType: builder.mutation({
      query: (id) => ({
        url: `/api/v1/car-type/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["carTypeList"],
    }),
  }),
});
export const {
  useGetCarTypeListQuery,
  useGetWebCarTypeListQuery,
  useCreateCarTypeMutation,
  useUpdateCarTypeMutation,
  useDeleteCarTypeMutation,
  useUploadImageMutation,
} = carTypeApi;
