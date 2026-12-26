export interface InfoRequest {
  id: string;
  propertyTitle: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  message: string;
  status: "pending" | "read" | "responded" | "archived";
  createdAt: string;
}