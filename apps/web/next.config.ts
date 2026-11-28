import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 'standalone' is required for the production Docker image.
  // It is disabled on local Windows/OneDrive builds where symlinks are restricted.
  output: process.env.DOCKER_BUILD === 'true' ? 'standalone' : undefined,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.sooqjordan.com',
      },
    ],
  },
};

export default nextConfig;
