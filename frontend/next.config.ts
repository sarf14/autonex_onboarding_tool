import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Use webpack instead of Turbopack to avoid PostCSS worker issues
  // Configure webpack to disable parallel processing
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Disable parallel processing in dev mode
      config.optimization = {
        ...config.optimization,
        minimize: false,
      };
      // Disable worker threads
      if (config.parallelism) {
        config.parallelism = 1;
      }
    }
    return config;
  },
  // Add empty turbopack config to silence the warning
  turbopack: {},
};

export default nextConfig;
