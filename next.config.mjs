import fs from "fs";
import path from "path";

/** @type {import('next').NextConfig} */
const isPreview = process.env.VERCEL_ENV === "preview";

const CONTENT_DIR = path.join(process.cwd(), "content");
const DATED_FILE = /^(\d{4}-\d{2}-\d{2})-(.+)\.mdx$/;

// Posts used to be served at /blog/YYYY-MM-DD-slug. Keep those URLs working
// now that the date prefix is stripped from the slug.
function legacyBlogRedirects() {
  if (!fs.existsSync(CONTENT_DIR)) {
    return [];
  }

  return fs
    .readdirSync(CONTENT_DIR)
    .map((file) => file.match(DATED_FILE))
    .filter(Boolean)
    .map((match) => ({
      source: `/blog/${match[1]}-${match[2].replace(/\.mdx$/, "")}`,
      destination: `/blog/${match[2].replace(/\.mdx$/, "")}`,
      permanent: true,
    }));
}

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return legacyBlogRedirects();
  },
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
