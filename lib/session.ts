import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User } from "@/src/redux/features/auth/authSlice";

export const cookieName = process.env.NODE_ENV === "production" ? "__Host-haven" : "haven";
export function apiBase() {
  const base = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL;
  if (!base) throw new Error("Missing API_BASE_URL");
  const url = new URL(base);
  url.pathname = url.pathname.replace(/(?:\/api\/v1)?\/?$/, "") + "/api/v1/";
  url.search = "";
  url.hash = "";
  return url;
}

export async function requireRole(role: User["role"]) {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) redirect("/auth/signin");
  const result = await fetch(new URL("users/self/in", apiBase()), {
    headers: { Authorization: "Bearer " + token },
    cache: "no-store",
    redirect: "error",
  });
  if (!result.ok) redirect("/auth/signin");
  const user: User = (await result.json()).data;
  if (!user || !["user", "admin"].includes(user.role)) redirect("/auth/signin");
  if (user.role !== role) redirect(user.role === "admin" ? "/admin" : "/buyer");
}
