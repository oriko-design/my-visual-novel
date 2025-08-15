import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
    unoptimized: false,
  },
  webpack: (config, { isServer }) => {
    // Handle static assets
    config.module.rules.push({
      test: /\.(png|jpg|jpeg|gif|svg)$/,
      type: 'asset/resource',
      generator: {
        filename: 'static/images/[hash][ext]',
      },
    });

    return config;
  },
};

export default nextConfig;
