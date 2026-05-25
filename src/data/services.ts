import type { Service } from "@/types";

export const services: Service[] = [
    {
        slug: "ai-ugc-performance-creatives",
        title: "AI Creative Campaigns",
        tagline:
            "Research-backed creative systems for brands that need more than random ad tests.",
        description:
            "We turn customer research, competitor mining, offer angles, and performance data into full campaign concepts — hooks, scripts, statics, video briefs, and testing roadmaps built to compound over time.",
        category: "ugc",
        badges: ["RESEARCH", "STRATEGY", "TESTING"],
        coverImage: null,
        isMajor: true,
    },
    {
        slug: "ai-creative-product-video",
        title: "High Performance AI Video Creatives",
        tagline:
            "AI-powered product videos built for scroll depth, hook retention, and paid social conversion.",
        description:
            "Cinematic AI product visuals, voiceovers, motion graphics, and punchy edits — designed to create new winning concepts quickly without waiting on traditional production timelines.",
        category: "product-video",
        badges: ["VOICEOVER", "AI VISUALS", "MOTION"],
        coverImage: null,
        isMajor: true,
    },
    {
        slug: "static-ad-creatives",
        title: "Static Ad Creatives",
        tagline:
            "Headline-first statics engineered to stop the scroll and make the next click feel obvious.",
        description:
            "We design statics from the copy out: clear hooks, offer framing, visual hierarchy, and feed/story/catalogue formats ready for Meta, TikTok, and retargeting campaigns.",
        category: "static",
        badges: ["FEED", "STORY", "CATALOGUE"],
        coverImage: null,
        isMajor: true,
    },
    {
        slug: "high-end-product-photoshoot",
        title: "High End Product Photoshoot",
        tagline:
            "Premium product imagery for brands that need their offer to look as sharp as it performs.",
        description:
            "Studio-grade product shots, lifestyle frames, launch assets, and catalogue-ready visuals — art-directed for ads, landing pages, social, and ecommerce storefronts.",
        category: "photoshoot",
        badges: ["STUDIO", "LIFESTYLE", "LAUNCH"],
        coverImage: null,
        isMajor: true,
    },
    {
        slug: "social-media-posts",
        title: "Social Media Post and Carousel",
        tagline:
            "Always-on posts and carousels that keep your brand warm between launches and ad tests.",
        description:
            "Designed social posts, educational carousels, product explainers, and campaign support assets formatted for Instagram, TikTok, Pinterest, and paid-social reuse.",
        category: "social",
        badges: ["POSTS", "CAROUSELS", "ALWAYS-ON"],
        coverImage: null,
        isMajor: true,
    },
];

export const majorServices = services.filter((s) => s.isMajor);
