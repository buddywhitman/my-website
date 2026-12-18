// Run after a successful production deployment. Without --submit this is a dry run.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const host = "buddywhitman.tech";
const origin = "https://" + host;
const key = "1364f5b2f3514acbb8efbdc7650c9863";
const keyLocation = origin + "/" + key + ".txt";
const state = process.env.INDEXNOW_STATE || ".next/indexnow.json";
const previous = existsSync(state) ? JSON.parse(readFileSync(state, "utf8")) : {};
const current = {};

async function read(url) {
  assert.equal(new URL(url).origin, origin);
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(25000) });
  assert.equal(response.status, 200, url);
  return response.text();
}

async function sitemap(url) {
  const xml = await read(url);
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1].replaceAll("&amp;", "&"));
  assert(urls.length, "Empty sitemap: " + url);
  return xml.includes("<sitemapindex") ? (await Promise.all(urls.map(sitemap))).flat() : urls;
}

assert.equal((await read(keyLocation)).trim(), key);
const urls = [...new Set(await sitemap(origin + "/sitemap.xml"))];
for (let i = 0; i < urls.length; i += 5) {
  await Promise.all(urls.slice(i, i + 5).map(async url => {
    const html = await read(url);
    // Ignore JS bundles, build IDs and generated styling in the rendered page.
    const content = html.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, tag => /^<(a|img|meta)\s/i.test(tag)
        ? tag.match(/\b(?:href|alt|content)="[^"]*"/g)?.join(" ") || " " : " ")
      .replace(/\s+/g, " ");
    current[url] = createHash("sha256").update(content).digest("hex");
  }));
}

const urlList = [...new Set([...urls, ...Object.keys(previous)])]
  .filter(url => previous[url] !== current[url]);
assert(urlList.every(url => new URL(url).origin === origin));
assert(urlList.length <= 10000);
console.log("Sitemap:", urls.length, "Changed or removed:", urlList.length);
if (process.argv.includes("--submit") && urlList.length) {
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(30000)
  });
  console.log("IndexNow:", result.status, await result.text());
  assert([200, 202].includes(result.status), "IndexNow submission failed");
  writeFileSync(state, JSON.stringify(current));
}
