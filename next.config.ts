import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    useTypeScriptCli: false,
  },
  images: {
    localPatterns: [{ pathname: '/images/competition/**', search: '' }],
  },
};

export default nextConfig;
