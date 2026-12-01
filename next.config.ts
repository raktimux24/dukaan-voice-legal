import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Production Clerk keys only accept samaanbol.space and its subdomains.
  // Local dev is served at https://local.samaanbol.space
  allowedDevOrigins: ['local.samaanbol.space'],
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // Tell coding agents when a security release of Next.js is available.
    agentUpgrade: 'security',
  },
  async redirects() {
    return [
      { source: '/billing-on-a-laptop', destination: '/#web', permanent: true },
      { source: '/:locale(hi|bn|ta|te|mr|kn|gu|ml|pa|or)/billing-on-a-laptop', destination: '/:locale#web', permanent: true },
      { source: "/:locale(hi|bn|ta|te|mr|kn|gu|ml|pa|or)/refund-policy", destination: "/refund-policy", permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/favicon.ico', destination: '/icon.svg', permanent: true },
      { source: '/privacy-policy.html', destination: '/privacy-policy', permanent: true },
      { source: '/terms-of-service.html', destination: '/terms-of-service', permanent: true },
    ];
  },
};

export default nextConfig;
