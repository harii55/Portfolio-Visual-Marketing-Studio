/**
 * Campaign case studies displayed in the `<CampaignGallery />` section.
 *
 * Image URLs are external (Unsplash) for now — when migrating to local
 * assets, drop them in `public/images/campaigns/` and reference relative
 * paths here. `next.config.ts` already whitelists `images.unsplash.com`.
 */

import type { Campaign } from "@/types";

export const campaigns: Campaign[] = [
    {
        id: "01",
        name: "Ethereal Beauty",
        brand: "Skincare Launch",
        challenge: "New skincare brand entering saturated market.",
        approach: "Minimalist visual system emphasizing ingredient transparency.",
        output: "15 image variations + 6 video ads",
        platform: "Instagram/Meta carousel ads → TikTok native content",
        result: "3.2x ROAS, 2,500+ qualified leads in 30 days",
        images: [
            "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556228552-523de5029056?q=80&w=800&auto=format&fit=crop",
        ],
    },
    {
        id: "02",
        name: "Urban Threads",
        brand: "Streetwear Collection",
        challenge: "D2C apparel brand struggling with creative fatigue.",
        approach: "Raw, documentary-style visuals with street casting.",
        output: "25 static creatives + 12 UGC-style videos",
        platform: "Meta dynamic ads → Pinterest shopping",
        result: "47% increase in CTR, 2.1x improvement in CAC",
        images: [
            "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
        ],
    },
    {
        id: "03",
        name: "Daily Ritual",
        brand: "Wellness Supplements",
        challenge: "Communicating product efficacy in a skeptical market.",
        approach: "Lifestyle-driven content showing real routines.",
        output: "20 lifestyle images + 8 testimonial videos",
        platform: "Meta → TikTok → Email sequences",
        result: "62% lift in conversion rate, 4.1x ROAS",
        images: [
            "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
        ],
    },
];
