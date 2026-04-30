/**
 * Campaign case studies. `coverImage` and `images` are null for now —
 * swap in real URLs or local paths when the final creative assets are ready.
 * The `<ImagePlaceholder />` component renders in their place automatically.
 */

import type { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
    {
        id: "01",
        slug: "ethereal-beauty",
        name: "Ethereal Beauty",
        brand: "Skincare Launch",
        challenge: "New skincare brand entering a saturated market with no social proof.",
        approach: "Minimalist visual system emphasising ingredient transparency and founder story.",
        output: "15 image variations + 6 video ads",
        platform: "Instagram/Meta carousel ads → TikTok native content",
        result: "3.2x ROAS, 2,500+ qualified leads in 30 days",
        metrics: [
            { value: "3.2x", label: "ROAS in 30 days" },
            { value: "2,500+", label: "Qualified leads" },
        ],
        coverImage: null,
        images: [null, null, null, null],
    },
    {
        id: "02",
        slug: "urban-threads",
        name: "Urban Threads",
        brand: "Streetwear Collection",
        challenge: "D2C apparel brand suffering from creative fatigue and plateauing CTR.",
        approach: "Raw, documentary-style visuals with street casting and real customers.",
        output: "25 static creatives + 12 UGC-style videos",
        platform: "Meta dynamic ads → Pinterest shopping",
        result: "47% increase in CTR, 2.1x improvement in CAC",
        metrics: [
            { value: "47%", label: "Increase in CTR" },
            { value: "2.1x", label: "CAC improvement" },
        ],
        coverImage: null,
        images: [null, null, null, null],
    },
    {
        id: "03",
        slug: "daily-ritual",
        name: "Daily Ritual",
        brand: "Wellness Supplements",
        challenge: "Communicating product efficacy in a sceptical market without medical claims.",
        approach: "Lifestyle-driven content showing real morning and evening routines.",
        output: "20 lifestyle images + 8 testimonial videos",
        platform: "Meta → TikTok → Email sequences",
        result: "62% lift in conversion rate, 4.1x ROAS",
        metrics: [
            { value: "62%", label: "Lift in conversion rate" },
            { value: "4.1x", label: "ROAS achieved" },
        ],
        coverImage: null,
        images: [null, null, null, null],
    },
    {
        id: "04",
        slug: "pulse-apparel",
        name: "Pulse Apparel",
        brand: "Athletic Wear",
        challenge: "Breaking into a crowded performance-wear category against established names.",
        approach: "High-energy split-test matrix: 40 creative variants across 4 audience segments.",
        output: "40 static + motion ads + 3 launch-day video spots",
        platform: "Meta Performance+ → Google Shopping",
        result: "5.0x ROAS, $180k revenue in launch month",
        metrics: [
            { value: "5.0x", label: "Launch month ROAS" },
            { value: "$180k", label: "Revenue, month 1" },
        ],
        coverImage: null,
        images: [null, null, null, null],
    },
];
