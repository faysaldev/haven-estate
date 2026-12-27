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
test("production frontend with an isolated API", async t => {
  const token = randomUUID();
  const user = { role: "user", name: "Test buyer" };
  const listingId = "661000000000000000000001";
  const savedPolicy = "Saved privacy text. ".repeat(20).trim();
  const calls = [];
  const upstream = await listen((req, res) => {
    calls.push({ path: req.url, authorization: req.headers.authorization,
      ip: req.headers["x-haven-client-ip"], agent: req.headers["x-haven-client-agent"] });
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/api/v1/auth/login") {
      res.end(JSON.stringify({ data: {
        user, accessToken: token, refreshToken: randomUUID(), expiresAt: Date.now() + 3600000,
      } }));
    } else if (req.url === "/api/v1/properties/" + listingId + "?countView=false") {
      res.end(JSON.stringify({ data: {
        _id: listingId, title: "Hillside Cottage", status: "rent", type: "house",
        location: "Lakeside", price: 825, area: 100, description: "Near the lake",
      } }));
    } else if (req.url === "/api/v1/admin/privacy-policy") {
      res.end(JSON.stringify({ data: savedPolicy }));
    } else if (req.url === "/api/v1/admin/terms-conditions") {
      res.end(JSON.stringify({ data: "Just a test" }));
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
  await t.test("browser sessions stay server-side and reject cross-origin writes", async () => {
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
    // The device list needs the visitor's own address and browser. A page cannot choose them.
    await fetch(base + "/notifications/unread", { headers: {
      ...headers, cookie, "user-agent": "Test browser", "x-forwarded-for": "203.0.113.9, 10.0.0.1",
      "x-haven-client-ip": "1.1.1.1", "x-haven-client-agent": "Made up",
    } });
    assert.deepEqual([calls.at(-1).path, calls.at(-1).agent], ["/api/v1/notifications/unread", "Test browser"]);
    assert.notEqual(calls.at(-1).ip, "1.1.1.1");
    assert.ok(calls.at(-1).ip);
    const logout = await post("/auth/logout", { ...headers, cookie });
    assert.match(logout.headers.get("set-cookie"), /Max-Age=0/i);
  });

  await t.test("homepage renders public navigation, search and all listing filters", async () => {
    const response = await fetch(new URL("/", base));
    assert.equal(response.status, 200);
    const html = await response.text();
    for (const path of [
      "/about", "/contact", "/listings", "/auth/signin", "/auth/signup",
      "/listings?status=sale", "/listings?status=rent",
      ...["apartment", "condo", "house", "land"].map(type => "/listings?type=" + type),
    ]) {
      assert.ok(html.includes('href="' + path + '"'), path);
    }
    assert.match(html, /aria-label="Search properties"/);
    for (const id of ["overview", "services", "properties"]) {
      assert.ok(html.includes('id="' + id + '"'), id);
    }
    assert.match(html, /_next\/image\?url=%2Fhome%2Fresidence\.webp/);
  });

  await t.test("public pages share navigation, search and footer links", async () => {
    for (const path of ["/about", "/contact", "/privacy-policy", "/terms-conditions"]) {
      const page = await fetch(new URL(path, base));
      assert.equal(page.status, 200, path);
      const html = await page.text();
      assert.match(html, /aria-label="Search properties"/);
      for (const href of ["/", "/listings", "/#services", "/auth/signin", "/auth/signup", "/listings?status=rent"]) {
        assert.ok(html.includes('href="' + href + '"'), path + " → " + href);
      }
      if (path === "/contact") {
        for (const field of ["name", "email", "phone", "message"]) {
          assert.ok(html.includes('name="' + field + '"'), field);
        }
        assert.match(html, /href="tel:\+8801646177169"/);
      }
    }
  });

  await t.test("listing metadata reads the published listing without counting a view", async () => {
    const page = await fetch(new URL("/listings/" + listingId, base));
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.match(html, /<title>Hillside Cottage – House for Rent \| Haven Estate<\/title>/);
    assert.match(html, /property="og:image"[^>]+\/social\/property\.png/);
    assert.ok(!calls.some(call => call.path === "/api/v1/properties/" + listingId));
    // A listing that does not exist is a real 404, so search engines drop it.
    assert.equal((await fetch(new URL("/listings/not-a-listing", base))).status, 404);
  });

  await t.test("the manifest and share cards reference available icons and artwork", async () => {
    const get = path => fetch(new URL(path, base));
    const manifest = await (await get("/manifest.webmanifest")).json();
    assert.equal(manifest.name, "Haven Estate");
    assert.equal(manifest.theme_color, "#007CDB");
    for (const icon of [...manifest.icons, ...manifest.shortcuts.flatMap(s => s.icons)]) {
      const file = await get(icon.src);
      assert.equal(file.status, 200, icon.src);
      const png = Buffer.from(await file.arrayBuffer());
      assert.equal(png.readUInt32BE(16) + "x" + png.readUInt32BE(20), icon.sizes);
    }
    for (const path of ["/favicon.ico", "/favicon.svg", "/apple-touch-icon.png", "/logo.svg", "/logo-white.svg"]) {
      assert.equal((await get(path)).status, 200, path);
    }
    for (const path of ["/", "/about", "/contact", "/listings", "/privacy-policy", "/terms-conditions"]) {
      const html = await (await get(path)).text();
      for (const field of ["og:image", "twitter:image"]) {
        const src = html.match(new RegExp('(?:name|property)="' + field + '"[^>]+content="([^"]+)"'))?.[1];
        assert.ok(src, path + " " + field);
        const image = await get(new URL(src).pathname);
        assert.equal(image.status, 200, src);
        const png = Buffer.from(await image.arrayBuffer());
        assert.equal(png.readUInt32BE(16), 1200);
        assert.equal(png.readUInt32BE(20), path === "/" && field === "twitter:image" ? 600 : 630);
      }
    }
  });

  await t.test("public pages render a saved policy, but not a few words of test text", async () => {
    for (const [path, expected] of [
      ["/privacy-policy", savedPolicy],
      ["/terms-conditions", "Cancellations and refunds"],
    ]) {
      const page = await fetch(new URL(path, base));
      assert.equal(page.status, 200);
      assert.ok((await page.text()).includes(expected), path);
    }
  });
});
