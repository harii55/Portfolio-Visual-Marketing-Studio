import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /**
     * Allow `next/image` to optimise our remote photography sources.
     * Add new hosts here when sourcing from a new CDN — never use plain
     * <img> tags, since they bypass image optimisation.
     */
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
        ],
    },
    reactStrictMode: true,
};

export default nextConfig;
