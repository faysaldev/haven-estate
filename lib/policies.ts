import { apiBase } from "./session";

export async function getPolicy(path: "privacy-policy" | "terms-conditions") {
  try {
    const result = await fetch(new URL("admin/" + path, apiBase()), { cache: "no-store" });
    if (result.ok) {
      const { data } = await result.json();
      // A few words cannot be a policy. Test text saved in the admin panel must not replace the real one.
      if (typeof data === "string" && data.trim().length >= 300) return data;
    }
  } catch {
    // Keep the built-in policy available during an API outage.
  }
  return null;
}
