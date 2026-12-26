"use client";

import { useEffect, type ReactNode } from "react";
import { useAppSelector } from "../redux/hooks";
import type { User } from "../redux/features/auth/authSlice";

export default function ProtectedProvider({ children, allowedRoles }: {
  children: ReactNode; allowedRoles: User["role"][];
}) {
  const { user, ready } = useAppSelector(state => state.auth);
  const allowed = !!user && allowedRoles.includes(user.role);
  useEffect(() => {
    if (ready && !allowed) window.location.replace("/auth/signin");
  }, [allowed, ready]);
  return allowed ? children : null;
}
