import { NextRequest, NextResponse } from "next/server";
import { apiBase, cookieName } from "@/lib/session";

const cookie = {
  httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/",
};
const resources = new Set(["auth", "properties", "bookings", "users", "buyers", "admin", "schedule-views", "request-info", "projects",
  "leads", "follow-ups", "customers", "deals", "my-deals", "payments", "finance", "notifications"]);

async function forward(request: NextRequest, context: RouteContext<"/api/v1/[...path]">) {
  // Custom headers require a successful preflight from cross-origin callers.
  const site = request.headers.get("sec-fetch-site");
  const origin = request.headers.get("origin");
  if (request.headers.get("x-haven-request") !== "1" ||
      (site && site !== "same-origin") || (origin && origin !== request.nextUrl.origin))
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });

  const { path } = await context.params;
  const bootstrap = path.length === 1 && path[0] === "session" && request.method === "GET";
  const route = bootstrap ? "users/self/in" : path.join("/");
  if ((!bootstrap && !resources.has(path[0])) || path.some(part => !/^[a-zA-Z0-9_-]+$/.test(part)) ||
      route === "bookings/webhook")
    return new NextResponse(null, { status: 404 });

  const token = request.cookies.get(cookieName)?.value;
  if (bootstrap && !token)
    return NextResponse.json({ data: null }, { headers: { "Cache-Control": "private, no-store" } });
  const headers = new Headers();
  if (token) headers.set("authorization", "Bearer " + token);
  const type = request.headers.get("content-type");
  if (type) headers.set("content-type", type);
  // The API only sees this server, so pass on whose device it is for the list of signed-in devices.
  // On Cloudflare a visitor can fake the start of x-forwarded-for, but not cf-connecting-ip.
  const cloudflare = globalThis.navigator?.userAgent === "Cloudflare-Workers";
  const ip = (cloudflare && request.headers.get("cf-connecting-ip")) || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip");
  if (ip) headers.set("x-haven-client-ip", ip);
  const agent = request.headers.get("user-agent");
  if (agent) headers.set("x-haven-client-agent", agent);
  const target = new URL(route, apiBase());
  target.search = request.nextUrl.search;
  const logout = route.toLowerCase() === "auth/logout" && request.method === "POST";
  const responseHeaders = { "Cache-Control": "private, no-store" };
  try {
    const upstream = await fetch(target, {
      method: request.method, headers, cache: "no-store", redirect: "manual",
      ...(request.body ? { body: request.body, duplex: "half" } : {}),
    });
    // Never follow a redirect with the visitor's token. Cloudflare has no redirect: "error".
    if (upstream.type === "opaqueredirect" || (upstream.status >= 300 && upstream.status < 400))
      throw new Error("Unexpected redirect");
    const payload = await upstream.json();
    const login = route.toLowerCase() === "auth/login" && upstream.ok;
    const answer = NextResponse.json(login ? { data: { user: payload.data.user } } : payload,
      { status: upstream.status, headers: responseHeaders });
    if (login) {
      answer.cookies.set(cookieName, payload.data.accessToken,
        { ...cookie, expires: new Date(payload.data.expiresAt) });
    } else if (logout || (route.toLowerCase() === "auth/change-password" && upstream.ok) || (token && upstream.status === 401 && !route.startsWith("auth/"))) {
      answer.cookies.set(cookieName, "", { ...cookie, maxAge: 0 });
    }
    return answer;
  } catch {
    const answer = NextResponse.json({ error: "Service unavailable. Try again shortly." },
      { status: 502, headers: responseHeaders });
    if (logout) answer.cookies.set(cookieName, "", { ...cookie, maxAge: 0 });
    return answer;
  }
}

export { forward as GET, forward as POST, forward as PATCH, forward as PUT, forward as DELETE };
