import type { Role } from "@/src/utils/roles";

export const stageLabels = {
  new: "New",
  contacted: "Contacted",
  follow_up: "Follow-up",
  viewing: "Viewing",
  negotiation: "Negotiation",
  won: "Won",
  lost: "Lost",
};
export type Stage = keyof typeof stageLabels;
// The statuses to choose from, without the ones that do not apply.
export const stagesWithout = (...hidden: Stage[]): Partial<Record<Stage, string>> =>
  Object.fromEntries(Object.entries(stageLabels).filter(([stage]) => !hidden.includes(stage as Stage)));

export const sourceLabels = {
  info_request: "Info request",
  viewing: "Viewing request",
  contact_form: "Contact form",
  phone: "Phone call",
  walk_in: "Walk-in",
  referral: "Referral",
  social: "Social media",
  other: "Other",
};
export type Source = keyof typeof sourceLabels;

export const followUpLabels = {
  call: "Call",
  email: "Email",
  meeting: "Meeting",
  viewing: "Viewing",
  other: "Other",
};
export type FollowUpType = keyof typeof followUpLabels;
export interface FollowUpPlan { type: FollowUpType; dueAt: string; note: string }

export interface LeadPerson {
  _id: string;
  name: string;
  role: Role;
  isSuspended?: boolean;
}

export interface Lead {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  source: Source;
  budget?: number;
  stage: Stage;
  lostReason?: string;
  assignedTo?: LeadPerson | null;
  property?: { _id: string; title: string; location: string; price: number } | null;
  customer?: string;
  nextFollowUp?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeadActivity {
  _id: string;
  type: "note" | "call" | "email" | "meeting" | "inquiry" | "viewing" | "stage" | "assigned" | "follow_up";
  text: string;
  by?: { name: string } | null;
  createdAt: string;
}

export interface FollowUp {
  _id: string;
  type: FollowUpType;
  dueAt: string;
  note?: string;
  doneAt?: string | null;
  result?: string;
}

export interface FollowUpWithLead extends FollowUp {
  lead: (Pick<Lead, "_id" | "name" | "email" | "phone" | "stage"> & { assignedTo?: { name: string } | null }) | null;
}

export type FollowUpView = "overdue" | "today" | "upcoming" | "done";

export interface LeadFull extends Lead {
  activities: LeadActivity[];
  followUps: FollowUp[];
}

export interface Customer {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  createdAt: string;
  leads: { _id: string; assignedTo?: { name: string } | null; property?: { title: string } | null }[];
}
