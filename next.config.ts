import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static site: `next build` writes everything to out/, served by Cloudflare.
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
