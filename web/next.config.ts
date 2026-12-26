import type { NextConfig } from "next";

const isExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" } : {}),
  images: { unoptimized: true },
  ...(!isExport
    ? {
        async rewrites() {
          const target = process.env.BLOOD_API_ORIGIN || "http://127.0.0.1:4825";
          return [
            {
              source: "/v1/:path*",
              destination: `${target}/v1/:path*`,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
