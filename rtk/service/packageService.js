import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const packageApi = createApi({
  reducerPath: "packageApi",
  tagTypes: ["getAllPackage"],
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
    getPackageList: builder.query({
      query: () => ({
        url: "/api/v1/package",
        method: "GET",
      }),
      providesTags: ["getAllPackage"],
    }),

    getWebPackageList: builder.query({
      query: () => ({
        url: "/api/v1/package",
        method: "GET",
      }),
      providesTags: ["getAllPackage"],
    }),

    createPackage: builder.mutation({
      query: (body) => ({
        url: "/api/v1/package",
        method: "POST",
        body,
      }),
      invalidatesTags: ["getAllPackage"],
    }),

    uploadImage: builder.mutation({
      query: (data) => ({
        url: "/api/v1/image-upload",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["getAllPackage"],
    }),

    updatePackage: builder.mutation({
      query: ({ updateId, form }) => ({
        url: `/api/v1/package/${updateId}`,
        method: "POST",
        body: form,
      }),
      invalidatesTags: ["getAllPackage"],
    }),

    deletePackage: builder.mutation({
      query: (id) => ({
        url: `/api/v1/package/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["getAllPackage"],
    }),
  }),
});
export const {
  useGetPackageListQuery,
  useGetWebPackageListQuery,
  useCreatePackageMutation,
  useUpdatePackageMutation,
  useDeletePackageMutation,
  useUploadImageMutation,
} = packageApi;
