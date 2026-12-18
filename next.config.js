/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: { "/rss.xml": ["./content/blog/*.mdx"] },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  // Ensure we use the latest experimental performance features
  experimental: {
    optimizePackageImports: ["@chakra-ui/react", "lucide-react", "framer-motion"],
  },
  // Leave the build path work.json free for the static /work page's data.
  async rewrites() {
    return [{ source: "/work.json", destination: "/api/work" }];
  },
  async redirects() {
    return [
      ...["buddywhitman.vercel.app", "www.buddywhitman.tech"].map(host => ({
        source: "/:path*",
        has: [{ type: "host", value: host.replaceAll(".", "[.]") }],
        destination: "https://buddywhitman.tech/:path*",
        permanent: true,
      })),
      ...["/work-sample", "/work-samples", "/work-sample.json", "/work-samples.json"].map(source => ({
        source,
        destination: source.endsWith(".json") ? "/work.json" : "/work",
        permanent: true,
      })),
      { source: "/work-record", destination: "/resume", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/.well-known/discord",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
