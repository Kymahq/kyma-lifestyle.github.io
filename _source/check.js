import { readFileSync, existsSync } from "node:fs";
import { strict as assert } from "node:assert";
const host = "https://kymahq.com";
const read = (path) => readFileSync(path, "utf8");
const pages = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => m[1],
);
const titles = new Set(),
  descriptions = new Set();
const filepath = (url) =>
  url.pathname.slice(1) + (url.pathname.endsWith("/") ? "index.html" : "");
for (const address of pages) {
  const html = read(filepath(new URL(address)));
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="(.+?)">/,
  )?.[1];
  assert(
    title && !titles.has(title),
    "Missing or duplicate title on " + address,
  );
  assert(
    description && !descriptions.has(description),
    "Missing or duplicate description on " + address,
  );
  titles.add(title);
  descriptions.add(description);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, address);
  assert(html.includes('rel="canonical" href="' + address + '"'), address);
  const schema = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1],
  );
  assert.equal(schema.url, address);
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw.replaceAll("&amp;", "&"), address);
    if (url.origin !== host) continue;
    const file = filepath(url);
    assert(existsSync(file), address + " links to missing " + file);
    if (url.hash)
      assert(
        read(file).includes('id="' + url.hash.slice(1) + '"'),
        address + " missing anchor " + raw,
      );
    if (file.endsWith(".html"))
      assert(
        pages.includes(host + url.pathname),
        "Missing from sitemap " + file,
      );
  }
}
console.log(
  "Verified metadata, structured data, local links and anchors on " +
    pages.length +
    " pages.",
);
