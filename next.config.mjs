/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/deconstruct-pyramid',
        destination: '/deconstruct-pyramid-v2',
        permanent: false,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'junzhisjz.oss-cn-hangzhou.aliyuncs.com',
        pathname: '/course-elegance-web/figma/**',
      },
      {
        protocol: 'https',
        hostname: 'oss-cn-hangzhou.aliyuncs.com',
        pathname: '/junzhisjz/course-elegance-web/figma/**',
      },
    ],
  },
}

export default nextConfig
