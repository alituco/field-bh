import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/recording", destination: "/participation#recording-notice", permanent: true },
      { source: "/download", destination: "https://onelink.to/dc32g5", permanent: false },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
