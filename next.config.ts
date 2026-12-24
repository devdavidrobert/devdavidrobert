import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  devIndicators: false,
  images: { unoptimized: true, qualities: [75, 90, 95] },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "devdavidrobert.vercel.app" }],
        destination: "https://www.devdavidrobert.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "devdavidrobert.com" }],
        destination: "https://www.devdavidrobert.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
