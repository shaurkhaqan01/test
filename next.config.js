// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/", // when user hits /
        destination: "/external-exposure/dashboard", // send them to /dashboard
        permanent: true, // true = 308 (permanent)
      },
    ];
  },
};

module.exports = nextConfig;
