import type { StaffRole } from "@/src/utils/roles";

export interface Agents {
  _id: string;
  name: string;
  number: string;
  email: string;
  user?: string;
}

export interface Project {
  _id: string;
  name: string;
  location: string;
  description: string;
  image?: string;
  totalUnits: number;
  units: { listed: number; available: number; reserved: number; sold: number; rented: number };
}

export interface StaffMember {
  _id: string;
  name: string;
  email: string;
  phoneNumber: string;
  role: StaffRole;
  isSuspended?: boolean;
}
