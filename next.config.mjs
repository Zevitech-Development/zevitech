/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["i.pinimg.com", "images.unsplash.com"],
  },
  async redirects() {
    return [
      // The Shopify landing page moved; keep old ad and bookmark links working.
      {
        source: "/landing-pages/shopify-development",
        destination: "/shopify",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
