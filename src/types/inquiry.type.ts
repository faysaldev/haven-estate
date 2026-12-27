export interface Listing {
  _id: string;
  title: string;
  location: string;
  price?: number;
  status?: "sale" | "rent";
  images?: string[];
}

interface Contact {
  _id: string;
  name: string;
  email?: string;
  phone: string;
  createdAt: string;
}

export interface Viewing extends Contact {
  property_id: Listing | null;
  view_date: string;
  view_time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}

export interface InfoRequest extends Contact {
  property_id: Listing | null;
  message: string;
  status: "unread" | "read" | "responded" | "archived";
  replies?: { text: string; sentAt: string; by?: { name: string } | null }[];
}

export interface Booking extends Contact {
  id: string;
  property: Listing | null;
  amount: number;
  date?: string;
  paidAt?: string;
  awaitingPayment: boolean;
  status: "pending" | "confirmed" | "completed" | "cancelled";
}
