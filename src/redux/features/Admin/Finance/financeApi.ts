import { baseApi } from "@/src/redux/baseApi/baseApi";
import type {
  DealFull, DealInput, DealState, DealSummary, FinanceSummary, Method, MyDeal, Payment, PaymentStatus, PaymentWithDeal,
  ProjectFinance, SaleUnit, Schedule, SoldProject, Terms, Totals,
} from "@/src/types/finance.type";

interface Paged<T> {
  data: T[];
  pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number };
}
const body = <T>(response: { data: T }) => response.data;
// A deal changes what a unit and its project show.
const sale = ["deals", "properties", "projects"] as const;

const financeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDeals: builder.query<Paged<DealSummary>, { page: number; limit: number; state?: DealState; search?: string }>({
      query: (params) => ({ url: "/deals", params }),
      transformResponse: body<Paged<DealSummary>>,
      providesTags: ["deals"],
    }),
    getDeal: builder.query<DealFull, string>({
      query: (id) => `/deals/${id}`,
      transformResponse: body<DealFull>,
      providesTags: ["deals"],
    }),
    getSaleUnits: builder.query<SaleUnit[], string | undefined>({
      query: (search) => ({ url: "/deals/units", params: { search } }),
      transformResponse: body<SaleUnit[]>,
      providesTags: ["deals", "properties"],
    }),
    previewSchedule: builder.query<Schedule, Terms>({
      query: (terms) => ({ url: "/deals/preview", method: "POST", body: terms }),
      transformResponse: body<Schedule>,
    }),
    createDeal: builder.mutation<{ _id: string; number: string }, DealInput>({
      query: (data) => ({ url: "/deals", method: "POST", body: data }),
      transformResponse: body<{ _id: string; number: string }>,
      invalidatesTags: sale,
    }),
    cancelDeal: builder.mutation<unknown, { id: string; reason: string }>({
      query: ({ id, reason }) => ({ url: `/deals/${id}/cancel`, method: "POST", body: { reason } }),
      invalidatesTags: sale,
    }),
    waiveFee: builder.mutation<unknown, { id: string; no: number; reason: string }>({
      query: ({ id, ...data }) => ({ url: `/deals/${id}/waive-fee`, method: "POST", body: data }),
      invalidatesTags: ["deals"],
    }),
    recordPayment: builder.mutation<Payment, {
      deal: string; amount: number; method: Method; receivedOn: string; reference: string; note: string;
    }>({
      query: ({ deal, ...data }) => ({ url: `/deals/${deal}/payments`, method: "POST", body: data }),
      transformResponse: body<Payment>,
      invalidatesTags: ["deals"],
    }),
    decidePayment: builder.mutation<Payment, { id: string; action: "approve" | "reject" | "reverse"; reason?: string }>({
      query: ({ id, action, reason }) => ({
        url: `/payments/${id}/${action}`, method: "POST", ...(reason && { body: { reason } }),
      }),
      transformResponse: body<Payment>,
      invalidatesTags: [...sale, "notifications"],
    }),
    getPayments: builder.query<Paged<PaymentWithDeal>, { status: PaymentStatus; page: number; limit: number }>({
      query: (params) => ({ url: "/payments", params }),
      transformResponse: body<Paged<PaymentWithDeal>>,
      providesTags: ["deals"],
    }),
    getPayment: builder.query<PaymentWithDeal, string>({
      query: (id) => `/payments/${id}`,
      transformResponse: body<PaymentWithDeal>,
      providesTags: ["deals"],
    }),
    getReceipt: builder.query<PaymentWithDeal, string>({
      query: (id) => `/payments/${id}/receipt`,
      transformResponse: body<PaymentWithDeal>,
      providesTags: ["deals"],
    }),
    addDealDocument: builder.mutation<unknown, { id: string; file: File }>({
      query: ({ id, file }) => {
        const form = new FormData();
        form.append("file", file);
        return { url: `/deals/${id}/documents`, method: "POST", body: form };
      },
      invalidatesTags: ["deals"],
    }),
    // A link works for five minutes, so ask for a new one each time.
    openDealDocument: builder.mutation<{ url: string }, { id: string; document: string }>({
      query: ({ id, document }) => `/deals/${id}/documents/${document}`,
      transformResponse: body<{ url: string }>,
    }),
    getFinance: builder.query<FinanceSummary, void>({
      query: () => "/finance/summary",
      transformResponse: body<FinanceSummary>,
      providesTags: ["deals"],
    }),
    getSoldProjects: builder.query<{ projects: SoldProject[]; other: Totals | null }, void>({
      query: () => "/finance/projects",
      transformResponse: body<{ projects: SoldProject[]; other: Totals | null }>,
      providesTags: ["deals", "projects"],
    }),
    getProjectFinance: builder.query<ProjectFinance, string>({
      query: (id) => `/finance/projects/${id}`,
      transformResponse: body<ProjectFinance>,
      providesTags: ["deals", "projects"],
    }),
    exportFinance: builder.mutation<Record<string, string | number>[], { type: string; from?: string; to?: string }>({
      query: (params) => ({ url: "/finance/export", params }),
      transformResponse: body<Record<string, string | number>[]>,
    }),
    getMyDeals: builder.query<MyDeal[], void>({
      query: () => "/my-deals",
      transformResponse: body<MyDeal[]>,
      providesTags: ["deals"],
    }),
    payInstallment: builder.mutation<{ url: string }, { id: string; amount: number }>({
      query: ({ id, amount }) => ({ url: `/my-deals/${id}/pay`, method: "POST", body: { amount } }),
      transformResponse: body<{ url: string }>,
    }),
    checkInstallment: builder.query<{ paid: boolean; amount?: number }, string>({
      query: (session) => `/my-deals/payment-check/${session}`,
      transformResponse: body<{ paid: boolean; amount?: number }>,
    }),
  }),
});

export const {
  useGetDealsQuery, useGetDealQuery, useGetSaleUnitsQuery, usePreviewScheduleQuery, useCreateDealMutation,
  useCancelDealMutation, useWaiveFeeMutation, useRecordPaymentMutation, useDecidePaymentMutation, useGetPaymentsQuery, useGetPaymentQuery,
  useGetReceiptQuery, useAddDealDocumentMutation, useOpenDealDocumentMutation, useGetFinanceQuery, useGetSoldProjectsQuery,
  useGetProjectFinanceQuery, useExportFinanceMutation, useGetMyDealsQuery, usePayInstallmentMutation, useCheckInstallmentQuery,
} = financeApi;
