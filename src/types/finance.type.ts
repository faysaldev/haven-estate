export type DealState = "current" | "overdue" | "paid" | "cancelled";
export type LineStatus = "paid" | "partial" | "due" | "overdue" | "upcoming";
export type PaymentStatus = "pending" | "approved" | "rejected" | "reversed";
export const methodLabels = { cash: "Cash", cheque: "Cheque", bank: "Bank transfer", online: "Online" };
export type Method = keyof typeof methodLabels;

export interface Money {
  total: number;
  fees: number;
  paid: number;
  pending: number;
  remaining: number;
  overdue: number;
  overpaid: number;
  next?: { no: number; label: string; dueDate: string; amount: number };
  state: DealState;
}
export interface Line {
  no: number;
  label: string;
  dueDate: string;
  amount: number;
  paid: number;
  remaining: number;
  lateFee: number;
  waived: boolean;
  status: LineStatus;
}
export interface DealUnit {
  _id: string;
  title: string;
  unitNumber?: string;
  location?: string;
  project?: { _id: string; name: string } | null;
}
interface Person { _id: string; name: string }
export interface DealCustomer extends Person { email?: string; phone?: string; address?: string }

export interface DealSummary extends Money {
  _id: string;
  number: string;
  customer: DealCustomer | null;
  property: DealUnit | null;
  agent?: Person | null;
  createdAt: string;
  commission: { total: number; earned: number };
}
export interface Payment {
  _id: string;
  amount: number;
  method: Method;
  reference?: string;
  receivedOn: string;
  note?: string;
  status: PaymentStatus;
  receiptNo?: string;
  reason?: string;
  recordedBy?: Person | null;
  decidedBy?: Person | null;
  reversedBy?: Person | null;
  createdAt: string;
}
export interface PaymentWithDeal extends Payment {
  deal: { _id: string; number: string; total: number; customer: DealCustomer | null; property: DealUnit | null } | null;
}
export interface DealFull {
  _id: string;
  number: string;
  status: "active" | "cancelled";
  customer: DealCustomer | null;
  property: DealUnit | null;
  agent?: Person | null;
  commissionRate: number;
  price: number;
  discount: number;
  lateFee: number;
  graceDays: number;
  waivedFees: { no: number; reason: string }[];
  notes?: string;
  cancelReason?: string;
  createdAt: string;
  documents: { _id: string; name: string; createdAt: string }[];
  statement: Money & { lines: Line[]; commission: { total: number; earned: number } };
  payments: Payment[];
}
export interface MyDeal {
  _id: string;
  number: string;
  status: "active" | "cancelled";
  property: DealUnit | null;
  statement: Money & { lines: Line[] };
  payments: Pick<Payment, "_id" | "amount" | "method" | "receivedOn" | "status" | "receiptNo">[];
}
export interface SaleUnit extends DealUnit { price: number; availability?: string }

export interface Terms {
  price: number;
  discount: number;
  downPayment: number;
  downPaymentDate: string;
  installments: number;
  everyMonths: number;
  firstDueDate?: string;
}
export interface DealInput extends Terms {
  customer: string;
  property: string;
  agent?: string;
  markSold: boolean;
  commissionRate: number;
  lateFee: number;
  graceDays: number;
  notes: string;
}
export interface Schedule { total: number; schedule: Pick<Line, "no" | "label" | "dueDate" | "amount">[] }

export interface Totals {
  deals: number;
  sales: number;
  fees: number;
  collected: number;
  remaining: number;
  overdue: number;
  pending: number;
  kept: number;
}
export interface Month { month: string; received: number; expected: number }
export interface FinanceSummary {
  totals: Totals;
  months: Month[];
  projects: (Totals & { _id: string; name: string })[];
  customers: (Totals & { _id: string; name: string; phone?: string })[];
  agents: { _id: string; name: string; deals: number; sales: number; commission: number; earned: number }[];
}
export interface SoldProject extends Totals {
  _id: string;
  name: string;
  location: string;
  image?: string;
  totalUnits: number;
  units: { sold: number };
  soldOut: boolean;
}
export interface ProjectFinance {
  _id: string;
  name: string;
  location: string;
  totalUnits: number;
  soldOut: boolean;
  totals: Totals;
  months: Month[];
  units: (DealUnit & { availability: string; deal: DealSummary | null })[];
  cancelled: DealSummary[];
}
