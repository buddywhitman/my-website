// Run against a production build or pass a deployed origin as the first argument.
import assert from "node:assert/strict";

const base = process.argv[2] || "http://localhost:3000";
async function read(path) {
  const response = await fetch(new URL(path, base), { redirect: "error" });
  assert.equal(response.status, 200, path);
  return response.text();
}

const [feed, hub, resume, sitemap, index] = await Promise.all(
  ["/work.json", "/work", "/resume", "/sitemap-0.xml", "/llms.txt"].map(read)
);
const { samples, experience, specialties } = JSON.parse(feed);
assert(specialties.length > 0);
assert.equal(new Set(specialties.map(s => s.url)).size, specialties.length);
for (const [entries, key] of [[samples, "projects"], [experience, "roles"]]) {
  const ids = new Set(entries.map(item => item.id));
  assert.equal(ids.size, entries.length, key);
  assert.deepEqual(new Set(specialties.flatMap(s => s[key])), ids, key);
}
for (const role of experience) {
  assert(resume.includes(`id="${role.id}"`), role.url);
}

for (const { url, projects, roles } of specialties) {
  const path = new URL(url).pathname;
  assert(sitemap.includes(`<loc>${url}</loc>`), url);
  assert(index.includes(`(${url})`), url);
  assert(hub.includes(`href="${path}"`), path);
  const html = await read(path);
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*>/)?.[0];
  assert(canonical?.includes(`href="${url}"`), path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  for (const id of projects) assert(html.includes(`id="${id}"`), path + "#" + id);
  for (const id of roles) assert(html.includes(`href="/resume#${id}"`), path + " " + id);
}
console.log(`Verified ${specialties.length} specialties, ${samples.length} work entries and ${experience.length} roles on ${base}`);
