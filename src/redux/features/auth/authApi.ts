import { baseApi } from "@/src/redux/baseApi/baseApi";

export interface Device {
  _id: string;
  ip?: string;
  userAgent?: string;
  lastActiveAt?: string;
  createdAt?: string;
  current: boolean;
}

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    logout: builder.mutation<unknown, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
    login: builder.mutation({
      query: (userInfo) => ({
        url: "/auth/login",
        method: "POST",
        body: userInfo,
      }),
    }),

    register: builder.mutation({
      query: (userInfo) => ({
        url: "/auth/register",
        method: "POST",
        body: userInfo,
      }),
    }),

    forgetPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    resetPassword: builder.mutation({
      query: (data) => ({
        url: `/auth/reset-password`,
        method: "POST",
        body: data,
      }),
    }),

    changePassword: builder.mutation<unknown, { oldPassword: string; newPassword: string }>({
      query: (data) => ({
        url: `/auth/change-password`,
        method: "POST",
        body: data,
      }),
    }),
    getDevices: builder.query<Device[], void>({
      query: () => "/auth/sessions",
      transformResponse: (response: { data: Device[] }) => response.data,
      providesTags: ["sessions"],
    }),
    signOutDevice: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/auth/sessions/${id}`, method: "DELETE" }),
      invalidatesTags: ["sessions"],
    }),
    signOutOthers: builder.mutation<unknown, void>({
      query: () => ({ url: "/auth/sessions", method: "DELETE" }),
      invalidatesTags: ["sessions"],
    }),
    verifyEmail: builder.mutation({
      query: (data) => ({
        url: `/auth/verify-email`,
        method: "POST",
        body: data,
      }),
    }),
    resendVerification: builder.mutation({
      query: ({ email }) => ({
        url: "/auth/resend-verification",
        method: "POST",
        body: { email },
      }),
    }),

  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useForgetPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useGetDevicesQuery,
  useSignOutDeviceMutation,
  useSignOutOthersMutation,
  useVerifyEmailMutation,
  useResendVerificationMutation,
} = authApi;
