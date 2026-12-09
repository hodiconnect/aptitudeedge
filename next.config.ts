import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is per-user and reads the session cookie, so pages render dynamically.
  serverExternalPackages: ["@prisma/adapter-pg", "pg", "pdfkit", "exceljs"],
  experimental: {
    serverActions: { bodySizeLimit: "5mb" }, // logo uploads and CSV imports
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
