import type { StaffMember } from "@/src/types/admin.type";
import type { StaffRole } from "@/src/utils/roles";
import { baseApi } from "@/src/redux/baseApi/baseApi";

export interface Invitation {
  name: string;
  email: string;
  phoneNumber: string;
  role: StaffRole;
}

const staffApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStaff: builder.query<StaffMember[], void>({
      query: () => "/admin/staff",
      transformResponse: (response: { data: StaffMember[] }) => response.data,
      providesTags: ["staff"],
    }),
    inviteStaff: builder.mutation<{ existing: boolean; emailSent: boolean }, Invitation>({
      query: (body) => ({ url: "/admin/staff", method: "POST", body }),
      transformResponse: (response: { data: { existing: boolean; emailSent: boolean } }) => response.data,
      invalidatesTags: ["staff", "agents"],
    }),
    updateStaff: builder.mutation<unknown, { id: string; role?: StaffRole; isSuspended?: boolean }>({
      query: ({ id, ...body }) => ({ url: `/admin/staff/${id}`, method: "PATCH", body }),
      invalidatesTags: ["staff", "agents"],
    }),
  }),
});

export const { useGetStaffQuery, useInviteStaffMutation, useUpdateStaffMutation } = staffApi;
