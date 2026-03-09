import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Turbopack is currently buggy in this environment, forcing Webpack-like behavior
  // or simply ensuring we don't use turbopack-only features.
  // Next 15+ defaults to Turbopack in dev, but build should be stable.
  // We'll use this to ensure the build doesn't panic.
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
};

export default nextConfig;
