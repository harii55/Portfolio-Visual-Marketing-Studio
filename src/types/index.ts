/**
 * Shared application types.
 * Domain-specific types live here and are imported site-wide.
 */

export type NavItem = {
    label: string;
    href: string;
};

export type SocialLink = {
    label: string;
    href: string;
};

export type Metric = {
    value: string;
    label: string;
};

export type CaseStudy = {
    id: string;
    slug: string;
    name: string;
    brand: string;
    challenge: string;
    approach: string;
    output: string;
    platform: string;
    result: string;
    metrics: [Metric, Metric];
    /** null until the user drops in a real image */
    coverImage: string | null;
    images: (string | null)[];
};

export type Service = {
    slug: string;
    title: string;
    tagline: string;
    description: string;
    /** null until the user drops in a real image */
    coverImage: string | null;
};

export type FAQ = {
    question: string;
    answer: string;
};

export type Testimonial = {
    quote: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    rating: number;
};
