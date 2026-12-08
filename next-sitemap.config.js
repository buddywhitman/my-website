/** @type {import('next-sitemap').IConfig} */
const NextSitemapConfig = {
  siteUrl: "https://buddywhitman.vercel.app",
  exclude: ["/404", "/500", "/keybase.txt"],
  autoLastmod: false,
  generateRobotsTxt: true,
};

module.exports = NextSitemapConfig;
