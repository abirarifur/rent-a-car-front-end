import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const carApi = createApi({
  reducerPath: "carApi",
  tagTypes: ["carList"],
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
    getCarList: builder.query({
      query: () => ({
        url: "/api/v1/cars",
        method: "GET",
      }),
      providesTags: ["carList"],
    }),

    getWebCarList: builder.query({
      query: () => ({
        url: "/api/v1/cars",
        method: "GET",
      }),
    }),

    createCar: builder.mutation({
      query: (data) => ({
        url: "/api/v1/cars",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["carList"],
    }),

    uploadImage: builder.mutation({
      query: (data) => ({
        url: "/api/v1/image-upload",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["carList"],
    }),

    updateCar: builder.mutation({
      query: ({ updateId, form }) => ({
        url: `/api/v1/cars/${updateId}`,
        method: "POST",
        body: form,
      }),
      invalidatesTags: ["carList"],
    }),

    deleteCar: builder.mutation({
      query: (id) => ({
        url: `/api/v1/cars/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["carList"],
    }),

    getCarListWithCarTypeId: builder.query({
      query: (id) => ({
        url: `/api/v1/cars/car-type/${id}`,
        method: "GET",
      }),
    }),
  }),
});
export const {
  useGetCarListQuery,
  useGetWebCarListQuery,
  useCreateCarMutation,
  useUpdateCarMutation,
  useDeleteCarMutation,
  useUploadImageMutation,
  useLazyGetCarListWithCarTypeIdQuery,
} = carApi;
