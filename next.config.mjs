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
    remotePatterns: [
      { protocol: "https", hostname: "api.microlink.io" },
    ],
  },
  async redirects() {
    return [
      { source: "/partners", destination: "/portfolio", permanent: true },
    ]
  },
}

export default nextConfig
