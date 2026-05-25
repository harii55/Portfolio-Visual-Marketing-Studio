import type { ServiceSample } from "@/types";

const UGC_PREVIEW =
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop";
const VIDEO_PREVIEW =
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop";
const STATIC_PREVIEW =
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop";
const PHOTO_PREVIEW =
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop";
const SOCIAL_PREVIEW =
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop";

export const serviceSamples: ServiceSample[] = [
    {
        serviceSlug: "ai-ugc-performance-creatives",
        label: "AI Creative Campaigns",
        previewImage: UGC_PREVIEW,
    },
    {
        serviceSlug: "ai-creative-product-video",
        label: "High Performance AI Video Creatives",
        previewImage: VIDEO_PREVIEW,
    },
    {
        serviceSlug: "static-ad-creatives",
        label: "Static Ad Creatives",
        previewImage: STATIC_PREVIEW,
    },
    {
        serviceSlug: "high-end-product-photoshoot",
        label: "High End Product Photoshoot",
        previewImage: PHOTO_PREVIEW,
    },
    {
        serviceSlug: "social-media-posts",
        label: "Social Media Post and Carousel",
        previewImage: SOCIAL_PREVIEW,
    },
];
