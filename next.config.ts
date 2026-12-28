import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.9", "192.168.1.15"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 88],
  },
};

export default nextConfig;
