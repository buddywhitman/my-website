import assert from "node:assert/strict";

const origin = process.argv[2] ?? "https://buddywhitman.tech";
const expected = [
  ["sedvik-site", "https://sedvik.com/"],
  ["aqua-ventures", "https://www.aquaventures.in/"],
  ["bnvca-site", "https://www.bnvca.co.in/"],
  ["vidya-tuition", "https://shirorekha.com/"],
  ["synovatech-site", null],
];

async function check() {
  const response = await fetch(new URL("/software", origin), { signal: AbortSignal.timeout(15000) });
  assert(response.ok, `Software returned ${response.status}`);
  const html = await response.text();
  assert(html.includes('id="client-websites"'), "Missing client website index");
  for (const [id, url] of expected) {
    const row = html.match(new RegExp(`<li\\b[^>]*\\bid="${id}"[^>]*>[\\s\\S]*?</(?:ol|ul|li)>`))?.[0];
    assert(row, `Missing client entry: ${id}`);
    assert(url ? row.includes(`href="${url}"`) : !row.includes('href="'), `Unexpected link for ${id}`);
  }
}

for (let attempt = 1; ; attempt++) {
  try {
    await check();
    console.log(`Client entries and links verified on ${origin}`);
    break;
  } catch (error) {
    if (attempt === 5) throw error;
    console.warn(error.message);
    await new Promise((resolve) => setTimeout(resolve, 10000));
  }
}
