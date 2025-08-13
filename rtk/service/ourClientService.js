import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const ourClientsApi = createApi({
  reducerPath: "ourClientsApi",
  tagTypes: ["ourClientList"],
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
    getOurClientList: builder.query({
      query: () => ({
        url: "/api/v1/our-client",
        method: "GET",
      }),
      providesTags: ["ourClientList"],
    }),

    getWebOurClientList: builder.query({
      query: () => ({
        url: "/api/v1/our-client",
        method: "GET",
      }),
    }),

    createOurClient: builder.mutation({
      query: (data) => ({
        url: "/api/v1/our-client",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["ourClientList"],
    }),

    uploadImage: builder.mutation({
      query: (data) => ({
        url: "/api/v1/image-upload",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["ourClientList"],
    }),

    updateOurClient: builder.mutation({
      query: ({ updateId, form }) => ({
        url: `/api/v1/our-client/${updateId}`,
        method: "POST",
        body: form,
      }),
      invalidatesTags: ["ourClientList"],
    }),

    deleteOurClient: builder.mutation({
      query: (id) => ({
        url: `/api/v1/our-client/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ourClientList"],
    }),
  }),
});
export const {
  useGetOurClientListQuery,
  useGetWebOurClientListQuery,
  useCreateOurClientMutation,
  useUpdateOurClientMutation,
  useDeleteOurClientMutation,
  useUploadImageMutation,
} = ourClientsApi;
