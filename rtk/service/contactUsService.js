import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const contactUsApi = createApi({
  reducerPath: "contactUsApi",
  tagTypes: ["contactList"],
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
    getContactUsList: builder.query({
      query: () => ({
        url: "/api/v1/contact-us",
        method: "GET",
      }),
      providesTags: ["contactList"],
    }),

    createContactUs: builder.mutation({
      query: (body) => ({
        url: "/api/v1/contact-us",
        method: "POST",
        body,
      }),
    }),

    deleteContactUs: builder.mutation({
      query: (id) => ({
        url: `/api/v1/contact-us/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["contactList"],
    }),
  }),
});
export const {
  useGetContactUsListQuery,
  useCreateContactUsMutation,
  useDeleteContactUsMutation,
} = contactUsApi;
