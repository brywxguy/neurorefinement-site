/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // Permanent (308) apex -> www. Only takes effect if the Vercel domain setting lets apex
  // requests reach the app; today Vercel answers them first with a 307 (see PR notes).
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'neurorefinement.com' }],
        destination: 'https://www.neurorefinement.com/:path*',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
