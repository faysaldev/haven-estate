export interface Booking {
  id: string;
  propertyTitle: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  moveInDate: string;
  amount: number;
  awaitingPayment: boolean;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}