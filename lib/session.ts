import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User } from "@/src/redux/features/auth/authSlice";
import { adminPages, homeFor, roleLabels, type AdminPage, type Role } from "@/src/utils/roles";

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

// The layout and the page both check access. Share one lookup per request.
const currentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  const result = await fetch(new URL("users/self/in", apiBase()), {
    headers: { Authorization: "Bearer " + token },
    cache: "no-store",
    redirect: "manual", // Cloudflare does not support "error". A redirect is not ok, so nobody is signed in.
  });
  return result.ok ? (await result.json()).data : null;
});

export async function requireRole(...allowed: Role[]) {
  const user = await currentUser();
  if (!user || !(user.role in roleLabels)) redirect("/auth/signin");
  if (!allowed.includes(user.role)) redirect(homeFor(user.role));
}

export const requirePage = (page: AdminPage) => requireRole(...adminPages[page]);
