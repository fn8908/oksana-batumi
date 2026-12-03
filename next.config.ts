import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // две виллы в Гонио оказались одной (19.11.2026)
  async redirects() {
    return [
      { source: "/:lang/obekty/villa-gonio-3", destination: "/:lang/obekty/villa-gonio-2", permanent: true },
      // 03.12.2026 главной снова стала классика, неон вернулся на /vice; адреса /classic ведут на главную
      { source: "/:lang/classic", destination: "/:lang", permanent: false },
      { source: "/:lang/classic/obekty/:slug", destination: "/:lang/obekty/:slug", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;
