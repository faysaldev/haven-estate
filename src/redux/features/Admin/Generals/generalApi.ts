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
  }),
});

export const {
  useCreateAgentsMutation,
  useUpdateAgentMutation,
  useDeleteAgentMutation,
  useGetAgentsQuery,
} = generalApi;
