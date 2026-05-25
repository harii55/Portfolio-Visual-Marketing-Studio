import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
        ],
    },
    reactStrictMode: true,
    async redirects() {
        return [
            {
                source: "/case-studies",
                destination: "/work",
                permanent: true,
            },
            {
                source: "/case-studies/:slug",
                destination: "/work/:slug",
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
