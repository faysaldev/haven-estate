import type { ScheduleViewingForm, RequestInfoForm, BookPropertyForm } from "@/src/components/property-details/types";
import type { Booking } from "@/src/types/inquiry.type";
import { baseApi } from "@/src/redux/baseApi/baseApi";

type PaymentCheck = { booking?: Booking | null } & (
  { paid: false } | { paid: true; bookingId: string; paidAt: string; status: Booking["status"] }
);

const buyersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createScheduleViewing: builder.mutation({
      invalidatesTags: ["scheduleView", "activity"],
      query: (scheduleBody: ScheduleViewingForm) => ({
        url: "/schedule-views",
        method: "POST",
        body: scheduleBody,
      }),
    }),
    getMyScheduleViewing: builder.query({
      providesTags: ["scheduleView"],
      query: (params) => ({
        params,
        url: "/schedule-views/my-schedule",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
    }),
    cancelScheduleViewing: builder.mutation({
      invalidatesTags: ["scheduleView", "activity"],
      query: (id) => ({
        url: `/schedule-views/${id}/status`,
        method: "PATCH",
        body: { status: "Cancelled" },
      }),
    }),
    createRequestViewing: builder.mutation({
      invalidatesTags: ["requestInfo", "activity"],
      query: (RequestBody: RequestInfoForm) => ({
        url: "/request-info",
        method: "POST",
        body: RequestBody,
      }),
    }),
    getMyRequestViewing: builder.query({
      providesTags: ["requestInfo"],
      query: (params) => ({
        params,
        url: "/request-info/my-request",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
    }),
    createBookingRequest: builder.mutation({
      invalidatesTags: ["bookingView", "activity"],
      query: (bookingsBody: BookPropertyForm) => ({
        url: "/bookings",
        method: "POST",
        body: bookingsBody,
      }),
    }),
    getMyBookingRequest: builder.query({
      providesTags: ["bookingView"],
      query: (params) => ({
        params,
        url: "/bookings/my-bookings",
        method: "GET",
      }),
      transformResponse: (res) => res.data,
    }),
    completeBooking: builder.mutation({
      invalidatesTags: ["bookingView", "activity"],
      query: ({ id }) => ({
        url: `/bookings/${id}/status`,
        method: "PATCH",
        body: { status: "completed" },
      }),
    }),

    getProfiles: builder.query({
      query: () => ({
        url: `/users/self/in`,
        method: "GET",
      }),
      providesTags: ["user"],
      transformResponse: (res) => res.data,
    }),

    updateProfile: builder.mutation({
      query: (profileBody) => ({
        url: `/users/self/update`,
        method: "PATCH",
        body: profileBody,
      }),
      invalidatesTags: ["user"],
    }),
    getBuyerRecentActivities: builder.query({
      providesTags: ["activity"],
      query: () => ({
        url: `/buyers/recent-activity`,
        method: "GET",
      }),
      transformResponse: (res) => res.data,
    }),
    // sending contact us page info
    sendingContactPageInfo: builder.mutation({
      query: (requestBody) => ({
        url: `/buyers/send_email`,
        method: "POST",
        body: requestBody,
      }),
      transformResponse: (res) => res.data,
    }),

    // Check the success payment
    checkPaymentStatus: builder.query<PaymentCheck, string>({
      query: (sessionId) => `/bookings/payment-check/${sessionId}`,
      transformResponse: (res: { data: PaymentCheck }) => res.data,
    }),
  }),
});

export const {
  useCreateScheduleViewingMutation,
  useCreateRequestViewingMutation,
  useCreateBookingRequestMutation,
  useGetMyBookingRequestQuery,
  useGetMyRequestViewingQuery,
  useGetMyScheduleViewingQuery,
  useCancelScheduleViewingMutation,
  useCompleteBookingMutation,
  useGetProfilesQuery,
  useUpdateProfileMutation,
  useGetBuyerRecentActivitiesQuery,
  // contact page sending contact page
  useSendingContactPageInfoMutation,

  // check payment
  useCheckPaymentStatusQuery,
} = buyersApi;
