import type { NextConfig } from 'next';

const staticExport = process.env.CLOUDFLARE_STATIC_EXPORT === '1';

const nextConfig: NextConfig = {
  output: staticExport ? 'export' : undefined,
  poweredByHeader: false,
  images: {
    unoptimized: staticExport,
    localPatterns: [{ pathname: '/images/competition/**', search: '' }],
  },
};

export default nextConfig;
