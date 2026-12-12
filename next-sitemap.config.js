const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");

/** @type {import('next-sitemap').IConfig} */
const NextSitemapConfig = {
  siteUrl: "https://buddywhitman.tech",
  exclude: ["/404", "/500", "/keybase.txt", "/rss.xml", "/work.json"],
  autoLastmod: false,
  transform: async (_config, loc) => {
    const slug = /^\/blog\/([a-z0-9-]+)$/.exec(loc)?.[1];
    if (!slug) return { loc };
    const file = path.join(__dirname, "content", "blog", slug + ".mdx");
    const { data } = matter(fs.readFileSync(file, "utf8"));
    return { loc, lastmod: new Date(data.updated ?? data.date).toISOString() };
  },
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: "/api/" },
    ],
  },
};

module.exports = NextSitemapConfig;
