/**
 * Itereel homepage copy — performance-pilled voice from the design system.
 */

export const homeCopy = {
    hero: {
        availability: "Available · Booking next week",
        headline: "The DTC funnel built to scale.",
        subcopy:
            "AI UGC, product video, and static creatives — voiceover, AI visuals, and motion. One team from concept to performance-ready delivery in 12–24 hours.",
        ctaPrimary: "Book a Call",
        ctaSecondary: "See the work",
    },
    intro: {
        leadPrefix: "Anyone can launch ads.",
        leadEmphasis: "We build what makes them last.",
        support:
            "From deep research to scroll-stopping creative — engineered for performance on Meta, TikTok, and beyond. We don't make pretty pictures; we engineer the next test that scales.",
    },
    mission: {
        eyebrow: "Our Mission",
        headline:
            "One stop solution for your brand — helping brands keep customers coming back for more.",
        body: "Ads bring customers in. High-converting creative with real emotion, voice, music, and captions keeps them engaged. We pair scroll-stopping production with performance-ready delivery — often in 12–24 hours, even on weekends.",
    },
    footer: {
        blurb:
            "Creative + Ads. Under one roof. Booking next week — we typically reply within 2 hours.",
        madeWith: "Made with midnight + signal",
    },
    footerCta: {
        eyebrow: "Ready when your next test is.",
        headline: "Let's map the fastest creative sprint for your brand.",
        body: "Book a call and we'll review your offer, current creatives, and what we'd ship first in 12–24 hours.",
        cta: "Book a Call",
        secondary: "Or email us directly",
    },
    majorServices: {
        eyebrow: "Custom curated ads for you",
    },
} as const;

export const heroTickerItems = [
    { kind: "label" as const, text: "AI UGC" },
    { kind: "label" as const, text: "Static Ads" },
    { kind: "label" as const, text: "Product Video" },
    { kind: "stat" as const, text: "30M+ Sales Tracked" },
    { kind: "label" as const, text: "12–24h Delivery" },
    { kind: "stat" as const, text: "30,000 Stores" },
    { kind: "label" as const, text: "30 Languages" },
    { kind: "stat" as const, text: "100,000+ Creatives" },
    { kind: "label" as const, text: "Weekends On" },
];
