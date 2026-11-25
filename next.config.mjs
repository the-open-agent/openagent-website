import { createMDX } from 'fumadocs-mdx/next';
import { redirects } from './lib/redirects.mjs';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.openagentai.org',
      },
    ],
  },
  async redirects() {
    return redirects;
  },
  async rewrites() {
    return [
      { source: '/docs/:path*.mdx', destination: '/llms.mdx/docs/:path*/content.md' },
      {
        source: '/docs/:path*',
        has: [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }],
        destination: '/llms.mdx/docs/:path*/content.md',
      },
    ];
  },
};

export default withMDX(config);
