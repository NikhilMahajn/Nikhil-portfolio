/** @type {import('next').NextConfig} */
const isPreview = process.env.VERCEL_ENV === "preview";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: isPreview ? "noindex, nofollow" : "index, follow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
