/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/', destination: '/menu.html' },
    ];
  },
};

export default nextConfig;
