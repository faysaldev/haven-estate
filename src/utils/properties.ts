export const availabilityLabels = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
  rented: "Rented",
};
export type Availability = keyof typeof availabilityLabels;

export interface Property {
  _id: string;
  title: string;
  price: number;
  location: string;
  type: "house" | "apartment" | "condo" | "land";
  status: "sale" | "rent";
  availability?: Availability;
  project?: { _id: string; name: string } | null;
  unitNumber?: string;
  bedrooms?: number;
  bathrooms?: number;
  views?: number;
  area: number;
  image?: string;
  images: string[];
  description: string;
  features: string[];
  createdAt?: string;
  agent?: {
    _id: string;
    name: string;
    number: string;
    email: string;
  } | null;
}
