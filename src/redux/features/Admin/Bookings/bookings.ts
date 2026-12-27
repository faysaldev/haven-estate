import { baseApi } from "@/src/redux/baseApi/baseApi";

const adminBookingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    deleteRequest: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/request-info/${id}`, method: "DELETE" }),
      invalidatesTags: ["requestInfo", "activity", "properties"],
    }),
    deleteBooking: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/bookings/${id}`, method: "DELETE" }),
      invalidatesTags: ["bookingView", "activity", "properties", "projects"],
    }),
    updateScheduleViewing: builder.mutation({
      query: ({ id, status }) => ({
        url: `/schedule-views/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["scheduleView", "activity", "properties"],
    }),
    getAllScheduleViewing: builder.query({
      query: (params) => ({
        params,
        url: "/schedule-views",
        method: "GET",
      }),
      providesTags: ["scheduleView"],
      transformResponse: (res) => res.data,
    }),
    adminCancelScheduleViewing: builder.mutation({
      query: (id) => ({
        url: `/schedule-views/${id}/status`,
        method: "PATCH",
        body: { status: "Cancelled" },
      }),
      invalidatesTags: ["scheduleView", "activity", "properties"],
    }),

    deleteScheduleViewing: builder.mutation({
      query: (id) => ({
        url: `/schedule-views/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["scheduleView", "activity", "properties"],
    }),
    updateRequestViewing: builder.mutation({
      query: ({ id, body }) => ({
        url: `/request-info/${id}/status`,
        method: "PATCH",
        body: body,
      }),
      invalidatesTags: ["requestInfo", "activity", "properties"],
    }),
    getAllRequestViewing: builder.query({
      query: (params) => ({
        params,
        url: "/request-info",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
      providesTags: ["requestInfo"],
    }),
    getAllBookingRequest: builder.query({
      query: (params) => ({
        url: "/bookings",
        method: "GET",
        params,
      }),
      transformResponse: (res) => res.data,
      providesTags: ["bookingView"],
    }),
    updateBookingRequest: builder.mutation({
      query: ({ id, status }) => ({
        url: `/bookings/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["bookingView", "activity", "properties", "projects"],
    }),
  }),
});

export const {
  useDeleteBookingMutation,
  useDeleteRequestMutation,
  useUpdateScheduleViewingMutation,
  useGetAllScheduleViewingQuery,
  useAdminCancelScheduleViewingMutation,
  useUpdateRequestViewingMutation,
  useGetAllRequestViewingQuery,
  useGetAllBookingRequestQuery,
  useUpdateBookingRequestMutation,
  useDeleteScheduleViewingMutation,
} = adminBookingsApi;
