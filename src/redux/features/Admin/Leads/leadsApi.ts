import { baseApi } from "@/src/redux/baseApi/baseApi";
import type {
  Customer, FollowUpPlan, FollowUpType, FollowUpView, FollowUpWithLead, Lead, LeadFull, LeadPerson, Source, Stage,
} from "@/src/types/lead.type";

export interface LeadFilters {
  search?: string;
  source?: string;
  assignedTo?: string;
}
export interface LeadInput {
  name: string;
  email: string;
  phone: string;
  budget: number | null;
  source: Source;
  note?: string;
  assignedTo?: string;
  stage?: Stage;
  followUp?: FollowUpPlan;
}
interface Paged<T> {
  data: T[];
  pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number };
}
const body = <T>(response: { data: T }) => response.data;

const leadsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLeads: builder.query<Paged<Lead>, LeadFilters & { stage?: Stage; page: number; limit: number }>({
      query: (params) => ({ url: "/leads", params }),
      transformResponse: body<Paged<Lead>>,
      providesTags: ["leads"],
    }),
    getLead: builder.query<LeadFull, string>({
      query: (id) => `/leads/${id}`,
      transformResponse: body<LeadFull>,
      providesTags: ["leads"],
    }),
    getLeadStaff: builder.query<LeadPerson[], void>({
      query: () => "/leads/staff",
      transformResponse: body<LeadPerson[]>,
      providesTags: ["staff"],
    }),
    createLead: builder.mutation<Lead, LeadInput>({
      query: (data) => ({ url: "/leads", method: "POST", body: data }),
      transformResponse: body<Lead>,
      invalidatesTags: ["leads", "followUps"],
    }),
    updateLead: builder.mutation<unknown, { id: string; data: Partial<LeadInput> }>({
      query: ({ id, data }) => ({ url: `/leads/${id}`, method: "PATCH", body: data }),
      invalidatesTags: ["leads", "followUps"],
    }),
    deleteLead: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/leads/${id}`, method: "DELETE" }),
      // The open lead page would refetch a lead that is gone, so it leaves first.
      invalidatesTags: (_result, error) => (error ? [] : ["followUps", "notifications"]),
    }),
    setLeadStage: builder.mutation<unknown, {
      id: string; stage: Stage; lostReason?: string; followUp?: FollowUpPlan; assignedTo?: string;
    }>({
      query: ({ id, ...data }) => ({ url: `/leads/${id}/stage`, method: "PATCH", body: data }),
      invalidatesTags: ["leads", "followUps"],
    }),
    assignLead: builder.mutation<Lead, { id: string; assignedTo: string | null }>({
      query: ({ id, assignedTo }) => ({ url: `/leads/${id}/assign`, method: "PATCH", body: { assignedTo } }),
      transformResponse: body<Lead>,
      invalidatesTags: ["leads", "followUps", "customers"],
    }),
    logActivity: builder.mutation<unknown, { id: string; type: string; text: string }>({
      query: ({ id, ...data }) => ({ url: `/leads/${id}/activities`, method: "POST", body: data }),
      invalidatesTags: ["leads"],
    }),
    convertLead: builder.mutation<Customer, string>({
      query: (id) => ({ url: `/leads/${id}/convert`, method: "POST" }),
      transformResponse: body<Customer>,
      invalidatesTags: ["leads", "customers", "followUps"],
    }),
    planFollowUp: builder.mutation<unknown, { lead: string; type: FollowUpType; dueAt: string; note: string }>({
      query: ({ lead, ...data }) => ({ url: `/leads/${lead}/follow-ups`, method: "POST", body: data }),
      invalidatesTags: ["leads", "followUps"],
    }),
    getFollowUps: builder.query<
      Paged<FollowUpWithLead> & { counts: Record<FollowUpView, number> },
      { view: FollowUpView; page: number; limit: number; assignedTo?: "me" }
    >({
      query: (params) => ({ url: "/follow-ups", params }),
      transformResponse: body<Paged<FollowUpWithLead> & { counts: Record<FollowUpView, number> }>,
      providesTags: ["followUps"],
    }),
    moveFollowUp: builder.mutation<unknown, { id: string; type: FollowUpType; dueAt: string; note: string }>({
      query: ({ id, ...data }) => ({ url: `/follow-ups/${id}`, method: "PATCH", body: data }),
      invalidatesTags: ["leads", "followUps"],
    }),
    completeFollowUp: builder.mutation<unknown, { id: string; result: string; stage?: Stage; followUp?: FollowUpPlan }>({
      query: ({ id, ...data }) => ({ url: `/follow-ups/${id}/complete`, method: "POST", body: data }),
      invalidatesTags: ["leads", "followUps"],
    }),
    getCustomers: builder.query<Paged<Customer>, { page: number; limit: number; search?: string }>({
      query: (params) => ({ url: "/customers", params }),
      transformResponse: body<Paged<Customer>>,
      providesTags: ["customers"],
    }),
    updateCustomer: builder.mutation<unknown, { id: string; data: Record<string, string> }>({
      query: ({ id, data }) => ({ url: `/customers/${id}`, method: "PATCH", body: data }),
      invalidatesTags: ["customers"],
    }),
  }),
});

export const {
  useGetLeadsQuery, useGetLeadQuery, useGetLeadStaffQuery, useCreateLeadMutation, useUpdateLeadMutation,
  useDeleteLeadMutation, useSetLeadStageMutation, useAssignLeadMutation, useLogActivityMutation,
  useConvertLeadMutation, usePlanFollowUpMutation, useGetFollowUpsQuery, useMoveFollowUpMutation,
  useCompleteFollowUpMutation, useGetCustomersQuery, useUpdateCustomerMutation,
} = leadsApi;
