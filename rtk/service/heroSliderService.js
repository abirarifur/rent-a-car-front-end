import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// Define a service using a base URL and expected endpoints
export const heroSliderApi = createApi({
  reducerPath: "heroSliderApi",
  tagTypes: ["heroSliderList"],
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
    getHeroSliderList: builder.query({
      query: () => ({
        url: "/api/v1/home-slider",
        method: "GET",
      }),
      providesTags: ["heroSliderList"],
    }),

    getWebHeroSliderList: builder.query({
      query: () => ({
        url: "/api/v1/home-slider",
        method: "GET",
      }),
    }),

    createHeroSlider: builder.mutation({
      query: (data) => ({
        url: "/api/v1/home-slider",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["heroSliderList"],
    }),

    uploadImage: builder.mutation({
      query: (data) => ({
        url: "/api/v1/image-upload",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["heroSliderList"],
    }),

    updateHeroSlider: builder.mutation({
      query: ({ updateId, form }) => ({
        url: `/api/v1/home-slider/${updateId}`,
        method: "POST",
        body: form,
      }),
      invalidatesTags: ["heroSliderList"],
    }),

    deleteHeroSlider: builder.mutation({
      query: (id) => ({
        url: `/api/v1/home-slider/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["heroSliderList"],
    }),

    getHeroSliderListWithCarTypeId: builder.query({
      query: (id) => ({
        url: `/api/v1/home-slider/car-type/${id}`,
        method: "GET",
      }),
    }),
  }),
});
export const {
  useGetHeroSliderListQuery,
  useGetWebHeroSliderListQuery,
  useCreateHeroSliderMutation,
  useUpdateHeroSliderMutation,
  useDeleteHeroSliderMutation,
  useUploadImageMutation,
  // useLazyGetCarListWithCarTypeIdQuery,
} = heroSliderApi;
