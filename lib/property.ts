import { apiBase } from "@/lib/session";

interface PropertyData {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: string;
  status: "sale" | "rent";
  bedrooms?: number;
  bathrooms?: number;
  area: number;
  features?: string[];
  images?: string[];
  image?: string;
}

// Reads a listing on the server, without counting a view.
export async function getProperty(id: string): Promise<PropertyData | null> {
  try {
    if (!/^[a-f0-9]{24}$/i.test(id)) return null;
    const url = new URL(`properties/${id}?countView=false`, apiBase());
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data?.data || null;
  } catch {
    return null;
  }
}
