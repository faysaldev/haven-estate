import type { Agents } from "@/src/types/admin.type";
import { baseApi } from "@/src/redux/baseApi/baseApi";

const generalApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createAgents: builder.mutation({
      query: (agents) => ({
        url: "/admin/agents",
        method: "POST",
        body: agents,
      }),
      invalidatesTags: ["agents"],
    }),
    getAgents: builder.query<Agents[], void>({
      query: () => ({
        url: "/admin/agents",
        method: "GET",
      }),
      providesTags: ["agents"],
      transformResponse: (response: { data: Agents[] }) => response.data,
    }),
    updateAgent: builder.mutation<unknown, { id: string } & Partial<Agents>>({
      query: ({ id, ...body }) => ({ url: `/admin/agents/${id}`, method: "PATCH", body }),
      invalidatesTags: ["agents", "properties"],
    }),
    deleteAgent: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/admin/agents/${id}`, method: "DELETE" }),
      invalidatesTags: ["agents"],
    }),
    updateTermsConditions: builder.mutation({
      query: (terms) => ({
        url: "/admin/terms-conditions",
        method: "PUT",
        body: terms,
      }),
      invalidatesTags: ["termsConditions"],
    }),
    getTermsConditions: builder.query<string, void>({
      query: () => ({
        url: "/admin/terms-conditions",
        method: "GET",
      }),
      providesTags: ["termsConditions"],
      transformResponse: (response: { data: string }) => response.data,
    }),

    updatePrivacyPolicy: builder.mutation({
      query: (privacy) => ({
        url: "/admin/privacy-policy",
        method: "PUT",
        body: privacy,
      }),
      invalidatesTags: ["privacyPolicy"],
    }),
    getPrivacyPolicy: builder.query<string, void>({
      query: () => ({
        url: "/admin/privacy-policy",
        method: "GET",
      }),
      providesTags: ["privacyPolicy"],
      transformResponse: (response: { data: string }) => response.data,
    }),
  }),
});

export const {
  useCreateAgentsMutation,
  useUpdateAgentMutation,
  useDeleteAgentMutation,
  useGetAgentsQuery,
  useUpdateTermsConditionsMutation,
  useGetTermsConditionsQuery,
  useUpdatePrivacyPolicyMutation,
  useGetPrivacyPolicyQuery,
} = generalApi;
