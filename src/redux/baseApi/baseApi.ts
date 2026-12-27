"use client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout } from "../features/auth/authSlice";

const request = fetchBaseQuery({
  baseUrl: "/api/v1/",
  headers: { "x-haven-request": "1" },
});

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: async (args, api, options) => {
    const result = await request(args, api, options);
    if ((result.error?.status === 401 && api.endpoint !== "login") ||
        (api.endpoint === "changePassword" && !result.error)) {
      api.dispatch(logout());
      api.dispatch(baseApi.util.resetApiState());
    }
    return result;
  },
  tagTypes: [
    "user",
    "agents",
    "termsConditions",
    "privacyPolicy",
    "properties",
    "projects",
    "staff",
    "leads",
    "followUps",
    "customers",
    "deals",
    "requestInfo",
    "scheduleView",
    "bookingView",
    "activity",
  ],
  endpoints: () => ({}),
});
