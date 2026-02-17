import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: "/api/prueba-vault",
        destination: "http://localhost:8085/prueba-vault",
      },
      {
        source: "/api/:path*",
        destination: "http://localhost:8083/api/:path*",
      },
    ];
  },
};

export default nextConfig;
