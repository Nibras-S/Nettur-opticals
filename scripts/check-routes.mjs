import assert from "node:assert/strict";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const paths = [
  "/",
  "/about",
  "/collections",
  "/collections/eyeglasses",
  "/collections/sunglasses",
  "/collections/contact-lenses",
  "/collections/optical-lenses",
  "/eye-care",
  "/technology",
  "/brands",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/products",
  "/products/square-edit",
  "/products/rectangle-edit",
  "/products/round-edit",
  "/products/cat-eye-edit",
  "/products/aviator-edit",
  "/products/geometric-edit",
  "/products/everyday-browline",
  "/products/classic-square-sunglasses",
  "/products/round-metal-sunglasses",
];
const assets = new Set();
const links = new Set();
const titles = new Set();
for (const path of paths) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, `${path}: status`);
  const html = await response.text();
  assert.ok(html.includes("<h1"), `${path}: h1`);
  assert.ok(html.includes('name="description"'), `${path}: description`);
  assert.ok(html.includes('rel="canonical"'), `${path}: canonical`);
  assert.ok(html.includes('property="og:title"'), `${path}: Open Graph`);
  assert.ok(html.includes("application/ld+json"), `${path}: schema`);
  assert.ok(
    html.includes("/og/nettur-opticals.png"),
    `${path}: branded share image`,
  );
  assert.ok(
    html.includes('property="og:image:width" content="1200"'),
    `${path}: share image width`,
  );
  assert.ok(
    html.includes('property="og:image:height" content="630"'),
    `${path}: share image height`,
  );
  if (path === "/") {
    const shapeCards = [...html.matchAll(/<a\b[^>]*class="shape-card"[^>]*>/g)];
    assert.equal(shapeCards.length, 6, "six shape browsing links");
    for (const card of shapeCards) {
      assert.ok(
        card[0].includes('href="/products?shape='),
        "shape links stay on the website",
      );
      assert.ok(
        !card[0].includes('target="_blank"'),
        "shape browsing stays in the same tab",
      );
    }
  }
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title, `${path}: title`);
  assert.ok(!titles.has(title), `${path}: unique title`);
  titles.add(title);
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const value = m[1].replaceAll("&amp;", "&");
    if (value.startsWith("/_next/image?")) {
      const original = new URL(value, base).searchParams.get("url");
      if (original?.startsWith("/images/")) assets.add(original);
      assets.add(value);
    }
    if (value.startsWith("/images/") || value.startsWith("/fonts/"))
      assets.add(value);
    if (
      value.startsWith("/") &&
      !value.startsWith("/_next") &&
      !value.startsWith("/icon") &&
      !value.startsWith("/images") &&
      !value.startsWith("/fonts")
    )
      links.add(value.split("#")[0]);
  }
  assert.ok(
    !/since\s+198[23]|established\s+198[23]/i.test(html),
    `${path}: no unconfirmed year`,
  );
  console.log(`PASS ${path}`);
}
for (const shape of [
  "square",
  "rectangle",
  "round",
  "cat-eye",
  "aviator",
  "geometric",
]) {
  const response = await fetch(`${base}/products?shape=${shape}`);
  assert.equal(response.status, 200, `shape ${shape}`);
  const html = await response.text();
  assert.ok(
    html.includes(`href="/products/${shape}-edit"`),
    `matching product for ${shape}`,
  );
  assert.ok(
    !html.includes("We haven’t added any"),
    `populated demo category: ${shape}`,
  );
}
const unknown = await (
  await fetch(`${base}/products?shape=missing-shape`)
).text();
assert.ok(
  unknown.includes("This shape isn’t listed."),
  "unknown shape is handled honestly",
);
for (const asset of assets) {
  const response = await fetch(base + asset);
  assert.equal(response.status, 200, asset);
  assert.ok(
    response.headers.get("content-type")?.startsWith("image/") ||
      asset.endsWith(".woff2"),
    asset,
  );
}
for (const link of links) {
  const response = await fetch(base + link);
  assert.equal(response.status, 200, `internal link ${link}`);
}
assert.equal((await fetch(base + "/missing-page")).status, 404);
assert.equal((await fetch(base + "/collections/missing-category")).status, 404);
for (const path of [
  "/robots.txt",
  "/sitemap.xml",
  "/favicon.ico",
  "/icon.png",
  "/apple-icon.png",
  "/branding/nettur-logo.png",
  "/og/nettur-opticals.png",
])
  assert.equal((await fetch(base + path)).status, 200, path);
assert.equal((await fetch(base + "/products/missing-style")).status, 404);
const valid = {
  name: "Test Customer",
  phone: "+91 90000 00000",
  email: "",
  type: "Eyeglasses",
  message: "A controlled testing enquiry.",
  consent: true,
  website: "",
};
const post = (body, headers = {}) =>
  fetch(base + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
assert.equal((await post("{}")).status, 400, "invalid payload");
assert.equal((await post("{")).status, 400, "malformed JSON");
assert.equal(
  (await post(valid, { Origin: "https://untrusted.example" })).status,
  403,
  "foreign origin",
);
assert.equal(
  (await post({ ...valid, website: "bot.example" })).status,
  400,
  "honeypot",
);
assert.equal((await post("x".repeat(13000))).status, 413, "oversized request");
if (process.env.TEST_UNCONFIGURED_CONTACT === "true") {
  const result = await post(valid);
  assert.equal(result.status, 503, "unconfigured delivery must fail");
  assert.equal((await result.json()).ok, undefined, "no fake success");
}
console.log(
  `PASS ${paths.length} pages, ${links.size} internal links, ${assets.size} image/font assets, metadata, 404, robots, sitemap and contact error handling.`,
);
