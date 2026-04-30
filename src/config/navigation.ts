/**
 * Navigation configuration.
 *
 * mainNav drives the top-level navbar links.
 * expertiseNav drives the mega-menu dropdown under "Expertise".
 */

import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
    { label: "About", href: "#about" },
    { label: "Case Studies", href: "/case-studies" },
];

export const expertiseNav = [
    {
        slug: "ai-creative-campaigns",
        label: "AI Creative Campaigns",
        tagline: "Concept, generate, and ship dozens of variations in days.",
        href: "/expertise/ai-creative-campaigns",
    },
    {
        slug: "ads-that-convert",
        label: "Ads That Convert",
        tagline: "High-performing ads for Meta, TikTok, and Pinterest.",
        href: "/expertise/ads-that-convert",
    },
    {
        slug: "social-media-management",
        label: "Social Media Management",
        tagline: "Always-on content systems that keep your channels converting.",
        href: "/expertise/social-media-management",
    },
] as const;
