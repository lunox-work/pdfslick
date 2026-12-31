const withMarkdoc = require('@markdoc/next.js')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  output: 'export',
  images: {
    unoptimized: true,
  },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md'],
  turbopack: {},
  experimental: {
    agentUpgrade: false,
    scrollRestoration: true
  },
}

const siteConfig = withMarkdoc()(nextConfig)

// Vibegarden's garden at /vibegarden, in `next dev` only
module.exports =
  process.env.NODE_ENV === 'development'
    ? require('vibegarden/next/config').withVibegarden(siteConfig)
    : siteConfig
