import { apiBase } from "./session";

export async function getPolicy(path: "privacy-policy" | "terms-conditions") {
  try {
    const result = await fetch(new URL("admin/" + path, apiBase()), { cache: "no-store" });
    if (result.ok) {
      const { data } = await result.json();
      if (typeof data === "string" && data.trim()) return data;
    }
  } catch {
    // Keep the built-in policy available during an API outage.
  }
  return null;
}
