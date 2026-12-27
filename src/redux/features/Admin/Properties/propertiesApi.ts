import type { Property } from "@/src/utils/properties";
import { baseApi } from "@/src/redux/baseApi/baseApi";

const propertiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createProperties: builder.mutation<Property, FormData>({
      query: (propertiesBody) => ({
        url: "/properties",
        method: "POST",
        body: propertiesBody,
      }),

      transformResponse: (response: { data: Property }) => response.data,
      invalidatesTags: ["properties", "activity", "projects", "bookingView"],
    }),
    updateProperties: builder.mutation<Property, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/properties/${id}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: (response: { data: Property }) => response.data,
      invalidatesTags: ["properties", "activity", "projects", "bookingView"],
    }),
    deleteProperties: builder.mutation({
      query: (propertiesId) => ({
        url: `/properties/${propertiesId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["properties", "activity", "projects", "bookingView"],
    }),
    getProperties: builder.query({
      query: (params) => ({
        url: "/properties",
        method: "GET",
        params: params || {},
      }),
      transformResponse: (response) => response.data,
      providesTags: ["properties"],
    }),
    getFeaturedProperties: builder.query({
      query: (params) => ({
        url: "/properties/featured-properties",
        method: "GET",
        params: params || {},
      }),
      transformResponse: (response) => response.data,
      providesTags: ["properties"],
    }),
    getAdminProperties: builder.query<{
      data: Property[];
      pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number };
    }, { page: number; limit: number; availability?: string; search?: string; project?: string }>({
      query: (params) => ({
        url: "/properties/admin",
        method: "GET",
        params: params || {},
      }),
      transformResponse: (response: { data: never }) => response.data,
      providesTags: ["properties"],
    }),
    getSingleProperties: builder.query({
      query: (propertyId) => ({
        url: `/properties/${encodeURIComponent(propertyId)}`,
        method: "GET",
      }),
      transformResponse: (response) => response.data,
      providesTags: ["properties"],
    }),
  }),
});

export const {
  useCreatePropertiesMutation,
  useGetPropertiesQuery,
  useUpdatePropertiesMutation,
  useDeletePropertiesMutation,
  useGetAdminPropertiesQuery,
  useGetSinglePropertiesQuery,
  useGetFeaturedPropertiesQuery,
} = propertiesApi;
