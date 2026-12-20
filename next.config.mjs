/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  serverExternalPackages: ["langsmith", "ws"],
  outputFileTracingIncludes: { "/api/assistant": ["./src/knowledge/**/*"] },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 92],
  },
  async headers() {
    return [
      {
        source: "/assets/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
