import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    images: {
        remotePatterns: [
          {
            protocol: process.env.NEXT_PUBLIC_API_URL?.startsWith('https') ? 'https' : 'http',
            hostname: new URL(process.env.NEXT_PUBLIC_API_URL).hostname,
            pathname: '/api/**',
          },
        ],
      },
};

export default withNextIntl(nextConfig);