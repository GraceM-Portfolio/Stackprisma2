
import type { NextConfig } from 'next'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
}

initOpenNextCloudflareForDev()

export default nextConfig
