/**
 * Single source of truth for site-wide metadata, contact details, and
 * third-party integration URLs. Components must read from here instead of
 * hardcoding strings — this keeps copy edits to a single file.
 */

import type { SocialLink } from "@/types";

export const siteConfig = {
    name: "Visual Performance",
    shortName: "Visual Marketer",
    tagline: "Creative + Ads. Under one roof.",
    description:
        "We bridge the gap between artistic storytelling and performance marketing. Creative production + ad management under one roof.",
    url: "https://visualperformance.co",
    contactEmail: "hello@visualperformance.co",

    /**
     * Calendly scheduling link. Replace with your real link.
     * Used by the Contact section CTA and by any "Book a call" buttons.
     */
    calendlyUrl: "https://calendly.com/your-handle/discovery-call",

    social: [
        { label: "Instagram", href: "https://instagram.com/" },
        { label: "LinkedIn", href: "https://linkedin.com/" },
        { label: "Twitter", href: "https://twitter.com/" },
    ] satisfies SocialLink[],
} as const;

export type SiteConfig = typeof siteConfig;
