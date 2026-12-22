import type { NextConfig } from "next";

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    // A static export has no image server, so resized copies are made ahead of
    // time by scripts/optimize-images.mjs and picked by lib/image-loader.ts.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [640, 1080, 1600, 1920],
    imageSizes: [384],
  },
}

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
