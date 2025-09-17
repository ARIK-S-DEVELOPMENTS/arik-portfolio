/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Other config options...
  experimental: {
    // Any experimental features
  },
  // Custom server configuration
  async rewrites() {
    return []
  },
}

// For development server port
if (process.env.NODE_ENV === "development") {
  nextConfig.port = 5827
}

module.exports = nextConfig
