import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images straight from Supabase. Vercel's optimizer returns 402 once
    // the plan's image quota is used up, which left photos broken.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
