import type { NextConfig } from 'next';

// GitHub Pages serves this project under /saman-jinadasa.
// With a custom domain, set basePath to '' and update siteUrl in content/site.ts.
const basePath = process.env.GITHUB_ACTIONS ? '/saman-jinadasa' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
