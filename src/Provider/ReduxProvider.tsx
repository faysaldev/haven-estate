"use client";

import { useEffect, type ReactNode } from "react";
import { store } from "@/src/redux/store/store";
import { setUser } from "@/src/redux/features/auth/authSlice";
import { Provider } from "react-redux";
import { Toaster } from "sonner";

export default function ReduxProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    try { localStorage.removeItem("persist:auth-haven"); } catch { /* storage disabled */ }
    const controller = new AbortController();
    fetch("/api/v1/session", {
      headers: { "x-haven-request": "1" }, signal: controller.signal, cache: "no-store",
    }).then(async response => response.ok ? (await response.json()).data : null)
      .catch(() => null)
      .then(user => {
        if (!controller.signal.aborted) store.dispatch(setUser(user));
      });
    return () => controller.abort();
  }, []);

  return (
    <Provider store={store}>
      {children}
      <Toaster position="top-right" />
    </Provider>
  );
}
