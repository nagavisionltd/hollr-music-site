
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/2026',
  assetPrefix: '/2026',
  transpilePackages: ['lucide-react'],
  images: {
    unoptimized: true, // Required for static export
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'i.scdn.co' },
      { protocol: 'https', hostname: 'lastfm.freetls.fastly.net' },
      { protocol: 'https', hostname: 'scontent.cdninstagram.com' },
    ],
  },
}

module.exports = nextConfig
