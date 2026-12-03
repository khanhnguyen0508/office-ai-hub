import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // Ẩn header "X-Powered-By: Next.js" để tránh hacker dò tìm công nghệ

  // Các HTTP Security Headers bảo vệ ứng dụng
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload', // Ép buộc sử dụng HTTPS
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block', // Chống tấn công XSS trên trình duyệt cũ
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY', // Chống tấn công Clickjacking (không cho trang khác nhúng iframe web của bạn)
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff', // Chống tấn công MIME type sniffing
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
