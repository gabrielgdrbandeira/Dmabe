/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    domains: [],
    // Necessário para export estático com next/image
    unoptimized: true,
  },
}

module.exports = nextConfig


