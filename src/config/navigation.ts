/**
 * Navigation configuration.
 *
 * mainNav drives the top-level navbar links.
 * expertiseNav drives the mega-menu dropdown under "Expertise".
 */

import type { NavItem } from "@/types";
import { services } from "@/data/services";

export const mainNav: NavItem[] = [
    { label: "About", href: "/#about" },
    { label: "Work", href: "/work" },
];

export const expertiseNav = services.map((s) => ({
    slug: s.slug,
    label: s.title,
    tagline: s.tagline,
    href: `/expertise/${s.slug}`,
}));
