import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/forma-man',
  assetPrefix: '/forma-man',
  images: { unoptimized: true },
};

export default nextConfig;
