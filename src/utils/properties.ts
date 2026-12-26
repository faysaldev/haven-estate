export interface Property {
  _id: string;
  title: string;
  price: number;
  location: string;
  type: "house" | "apartment" | "condo" | "land";
  status: "sale" | "rent";
  bedrooms?: number;
  bathrooms?: number;
  views?: number;
  area: number;
  image?: string;
  images: string[];
  description: string;
  features: string[];
  agent?: {
    _id: string;
    name: string;
    number: string;
    email: string;
  } | null;
}
