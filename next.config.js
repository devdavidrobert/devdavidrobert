/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure images for Vercel deployment
  images: {
    unoptimized: true, // Required for public folder images to work on Vercel
    qualities: [75, 95], // Allow quality 95 for high-quality images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
      },
    ],
  },

  // Set the base path if you're not deploying to the root of the domain
  // basePath: '/your-subdirectory', // Uncomment and set if not at root domain

  // Experimental features
  experimental: {},

  // Disable source maps in production for smaller bundle size
  productionBrowserSourceMaps: false,
};

module.exports = nextConfig;
