import { baseApi } from "@/src/redux/baseApi/baseApi";

export interface Notification {
  _id: string;
  type: "viewing" | "request" | "booking" | "lead" | "payment" | "deal";
  item: string;
  title: string;
  text: string;
  readAt: string | null;
  createdAt: string;
}
interface NotificationList {
  data: Notification[];
  unread: number;
  pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number };
}

// How often an open page looks for news.
export const live = { pollingInterval: 30_000, skipPollingIfUnfocused: true, refetchOnFocus: true, refetchOnMountOrArgChange: true };

const notificationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUnreadCount: builder.query<number, void>({
      query: () => "/notifications/unread",
      transformResponse: (response: { data: { count: number } }) => response.data.count,
      providesTags: ["notifications"],
    }),
    getNotifications: builder.query<NotificationList, { view?: "unread"; page: number; limit: number }>({
      query: (params) => ({ url: "/notifications", params }),
      transformResponse: (response: { data: NotificationList }) => response.data,
      providesTags: ["notifications"],
    }),
    // Without an id, marks everything as read.
    markRead: builder.mutation<unknown, string | void>({
      query: (id) => ({ url: id ? `/notifications/${id}/read` : "/notifications/read", method: "POST" }),
      invalidatesTags: ["notifications"],
    }),
  }),
});

export const { useGetUnreadCountQuery, useGetNotificationsQuery, useMarkReadMutation } = notificationsApi;
