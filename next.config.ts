import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // 90 is used for the portrait, where JPEG artefacts show on skin and hair.
  images: { qualities: [75, 90] },
  async redirects() {
    // The old site linked straight to /cv.pdf. Send those links to the CV page.
    return [{ source: '/cv.pdf', destination: '/cv', permanent: false }]
  },
}

export default nextConfig
