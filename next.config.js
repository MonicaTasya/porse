/** @type {import('next').NextConfig} */

module.exports = {
  output: "standalone",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH,
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
      },
      {
        protocol: "https",
        hostname: "ukm.ugm.ac.id",
        port: "",
      },
      {
        protocol: "https",
        hostname: "pionir.ugm.ac.id",
        port: "",
        pathname: "/strapi/uploads/**",
      },
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  async rewrites() {
    const rewrites = [
      {
        source: "/.well-known/:path*",
        destination: "/2025/.well-known/:path*",
      },
    ];

    if (process.env.NEXT_PUBLIC_BASE_PATH) {
      rewrites.push({
        source: "/firebase-messaging-sw.js",
        destination: "/firebase-messaging-sw.js",
      });
    }

    return rewrites;
  },
  async headers() {
    return [
      {
        source: "/firebase-messaging-sw.js",
        headers: [
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Type",
            value: "application/javascript",
          },
        ],
      },
      ...(process.env.NEXT_PUBLIC_BASE_PATH
        ? [
            {
              source: `${process.env.NEXT_PUBLIC_BASE_PATH}/firebase-messaging-sw.js`,
              headers: [
                {
                  key: "Service-Worker-Allowed",
                  value: "/",
                },
                {
                  key: "Cache-Control",
                  value: "no-cache, no-store, must-revalidate",
                },
                {
                  key: "Content-Type",
                  value: "application/javascript",
                },
              ],
            },
          ]
        : []),
    ];
  },
  webpack: (config) => {
    config.resolve.mainFields = ["browser", "module", "main"];
    return config;
  },
};
