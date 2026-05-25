/**
 * Single source of truth for site-wide metadata, contact details, and
 * third-party integration URLs.
 */

import type { SocialLink } from "@/types";

export const siteConfig = {
    name: "Itereel",
    shortName: "Itereel",
    tagline: "Creative + Ads. Under one roof.",
    description:
        "AI UGC, product video, and static creatives — engineered for performance on Meta and TikTok. 12–24 hour delivery, even on weekends.",
    url: "https://itereel.com",
    contactEmail: "hello@itereel.com",

    bookingCalLink: "hariny-patel/30min",
    bookingUrl: "https://cal.com/hariny-patel/30min",

    social: [
        { label: "Instagram", href: "https://instagram.com/" },
        { label: "LinkedIn", href: "https://linkedin.com/" },
        { label: "Twitter", href: "https://twitter.com/" },
        { label: "YouTube", href: "https://youtube.com/" },
    ] satisfies SocialLink[],
} as const;

export type SiteConfig = typeof siteConfig;
