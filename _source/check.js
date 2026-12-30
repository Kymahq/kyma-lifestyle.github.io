import {
  redirects,
  products,
  journeys,
  productGroups,
  journeyGroups,
  solutions,
} from "./catalogue.js";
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
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, "Duplicate id on " + address);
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

for (const [from, to] of Object.entries(redirects)) {
  const stub = read(filepath(new URL(from, host)));
  assert(!pages.includes(host + from) && pages.includes(host + to), from);
  assert(stub.includes('rel="canonical" href="' + host + to + '"'), from);
  assert(stub.includes('content="0; url=' + to + '"'), from);
}
for (const [collection, groups] of [
  [products, productGroups],
  [journeys, journeyGroups],
]) {
  const members = groups.flatMap((g) => g.items);
  for (const item of collection)
    assert(members.includes(item), "Unlisted " + item.url);
}
for (const item of [...products, ...solutions]) {
  assert(
    ["Live", "In development", "Roadmap"].includes(item.status),
    "Missing or invalid status on " + item.url,
  );
}
console.log("Verified catalogue groups, availability and legacy URLs.");

for (const suite of solutions) {
  assert(suite.headline, "Missing headline on " + suite.url);
  for (const file of ["index.html", "solutions/index.html"]) {
    const html = read(file);
    assert(
      html.includes(suite.headline),
      "Missing " + suite.name + " headline in " + file,
    );
    assert(
      html.includes(suite.description),
      "Missing " + suite.name + " description in " + file,
    );
  }
}

const customerImages = read("index.html").match(
  /<section class="customers"[^>]*>([\s\S]*?)<\/section>/,
)?.[1];
assert(customerImages?.includes("<img "), "Missing homepage customer logos");
for (const [, src] of customerImages.matchAll(/\bsrc="([^"]+)"/g)) {
  assert(
    /^\/assets\/customers\/[\w-]+\.(webp|svg|png)$/.test(src),
    "Customer logos must be hosted locally: " + src,
  );
}
