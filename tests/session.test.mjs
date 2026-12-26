import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import next from "next";

async function listen(handler) {
  const server = createServer(handler).listen(0, "127.0.0.1");
  await once(server, "listening");
  return server;
}

// Run against the production build with an isolated API. No user credentials required.
test("browser sessions stay server-side and reject cross-origin writes", async t => {
  const token = randomUUID();
  const user = { role: "user", name: "Test buyer" };
  const calls = [];
  const upstream = await listen((req, res) => {
    calls.push({ path: req.url, authorization: req.headers.authorization });
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/api/v1/auth/login") {
      res.end(JSON.stringify({ data: {
        user, accessToken: token, refreshToken: randomUUID(), expiresAt: Date.now() + 3600000,
      } }));
    } else if (req.headers.authorization === "Bearer " + token) {
      res.end(JSON.stringify({ data: user }));
    } else {
      res.writeHead(401).end(JSON.stringify({ error: "Please sign in." }));
    }
  });
  t.after(() => upstream.close());
  process.env.API_BASE_URL = "http://127.0.0.1:" + upstream.address().port;
  const app = next({ dev: false, hostname: "localhost" });
  t.after(() => app.close());
  await app.prepare();
  const server = await listen(app.getRequestHandler());
  t.after(() => server.close());
  const base = "http://localhost:" + server.address().port + "/api/v1";
  const headers = { "x-haven-request": "1" };
  const post = (path, extra) => fetch(base + path, { method: "POST", headers: extra });
  assert.equal((await post("/auth/login", {})).status, 403);
  assert.equal((await post("/auth/login", { ...headers, origin: "https://untrusted.example" })).status, 403);
  assert.equal((await post("/bookings/webhook", headers)).status, 404);
  assert.equal(calls.length, 0);

  const login = await post("/auth/login", headers);
  assert.equal(login.status, 200);
  assert.deepEqual(await login.json(), { data: { user } });
  const setCookie = login.headers.get("set-cookie");
  for (const flag of ["HttpOnly", "Secure", "SameSite=lax", "Path=/"])
    assert.ok(setCookie.toLowerCase().includes(flag.toLowerCase()), flag);
  const cookie = setCookie.split(";")[0];
  const profile = await fetch(base + "/session", {
    headers: { ...headers, cookie, authorization: "Bearer ignored" },
  });
  assert.deepEqual(await profile.json(), { data: user });
  assert.equal(calls.at(-1).authorization, "Bearer " + token);
  assert.match(profile.headers.get("cache-control"), /no-store/);
  const logout = await post("/auth/logout", { ...headers, cookie });
  assert.match(logout.headers.get("set-cookie"), /Max-Age=0/i);
});
