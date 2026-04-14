import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Move allowedDevOrigins to the root as suggested by the Next.js error log
  // @ts-ignore - Some versions of Next.js might not have this in the type definition yet
  allowedDevOrigins: ['26.104.144.78', 'localhost:3000'],
};

export default nextConfig;
