import { baseApi } from "@/src/redux/baseApi/baseApi";
import type { Booking, InfoRequest, Listing, Viewing } from "@/src/types/inquiry.type";

interface Paged<T> {
  data: T[];
  pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number };
}
interface Filters { page: number; limit: number; search?: string; status?: string }
export interface ViewingInput { name: string; email: string; phone: string; property_id: string; view_date: string; view_time: string }

const adminBookingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    deleteRequest: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/request-info/${id}`, method: "DELETE" }),
      invalidatesTags: ["requestInfo", "activity", "properties", "notifications"],
    }),
    deleteBooking: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/bookings/${id}`, method: "DELETE" }),
      invalidatesTags: ["bookingView", "activity", "properties", "projects", "notifications"],
    }),
    updateScheduleViewing: builder.mutation<unknown, { id: string; status: Viewing["status"] }>({
      query: ({ id, status }) => ({
        url: `/schedule-views/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["scheduleView", "activity", "properties", "leads"],
    }),
    getAllScheduleViewing: builder.query<Paged<Viewing>, Filters & { from?: string; to?: string }>({
      query: (params) => ({
        params,
        url: "/schedule-views",
        method: "GET",
      }),
      providesTags: ["scheduleView"],
      transformResponse: (res: { data: never }) => res.data,
    }),
    // One item for a notification. Never reuse an old copy.
    getViewing: builder.query<Viewing, string>({
      query: (id) => `/schedule-views/${id}`, transformResponse: (res: { data: Viewing }) => res.data, keepUnusedDataFor: 0,
    }),
    getRequest: builder.query<InfoRequest, string>({
      query: (id) => `/request-info/${id}`, transformResponse: (res: { data: InfoRequest }) => res.data, keepUnusedDataFor: 0,
    }),
    getBooking: builder.query<Booking, string>({
      query: (id) => `/bookings/${id}`, transformResponse: (res: { data: Booking }) => res.data, keepUnusedDataFor: 0,
    }),
    getViewableListings: builder.query<Listing[], string | undefined>({
      query: (search) => ({ url: "/schedule-views/listings", params: { search } }),
      transformResponse: (res: { data: Listing[] }) => res.data,
      providesTags: ["properties"],
    }),
    addViewing: builder.mutation<unknown, ViewingInput>({
      query: (body) => ({ url: "/schedule-views/staff", method: "POST", body }),
      invalidatesTags: ["scheduleView", "activity", "leads"],
    }),
    replyToRequest: builder.mutation<unknown, { id: string; message: string }>({
      query: ({ id, message }) => ({ url: `/request-info/${id}/reply`, method: "POST", body: { message } }),
      invalidatesTags: ["requestInfo", "activity", "leads"],
    }),
    deleteScheduleViewing: builder.mutation<unknown, string>({
      query: (id) => ({
        url: `/schedule-views/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["scheduleView", "activity", "properties", "notifications"],
    }),
    updateRequestViewing: builder.mutation<unknown, { id: string; body: { status: InfoRequest["status"]; from?: InfoRequest["status"] } }>({
      query: ({ id, body }) => ({
        url: `/request-info/${id}/status`,
        method: "PATCH",
        body: body,
      }),
      invalidatesTags: ["requestInfo", "activity", "properties"],
    }),
    getAllRequestViewing: builder.query<Paged<InfoRequest>, Filters>({
      query: (params) => ({
        params,
        url: "/request-info",
        method: "GET",
      }),
      transformResponse: (res: { data: never }) => res.data,
      providesTags: ["requestInfo"],
    }),
    getAllBookingRequest: builder.query<Paged<Booking>, Filters>({
      query: (params) => ({
        url: "/bookings",
        method: "GET",
        params,
      }),
      transformResponse: (res: { data: never }) => res.data,
      providesTags: ["bookingView"],
    }),
    updateBookingRequest: builder.mutation<unknown, { id: string; status: Booking["status"] }>({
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
  useLazyGetViewingQuery,
  useLazyGetRequestQuery,
  useLazyGetBookingQuery,
  useDeleteBookingMutation,
  useDeleteRequestMutation,
  useUpdateScheduleViewingMutation,
  useGetAllScheduleViewingQuery,
  useGetViewableListingsQuery,
  useAddViewingMutation,
  useReplyToRequestMutation,
  useUpdateRequestViewingMutation,
  useGetAllRequestViewingQuery,
  useGetAllBookingRequestQuery,
  useUpdateBookingRequestMutation,
  useDeleteScheduleViewingMutation,
} = adminBookingsApi;
