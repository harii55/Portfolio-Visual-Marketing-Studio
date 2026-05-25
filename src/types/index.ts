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

export type ServiceCategory =
    | "ugc"
    | "product-video"
    | "static"
    | "photoshoot"
    | "social";

export type Service = {
    slug: string;
    title: string;
    tagline: string;
    description: string;
    category: ServiceCategory;
    badges?: string[];
    /** null until the user drops in a real image */
    coverImage: string | null;
    isMajor?: boolean;
};

export type Differentiator = {
    title: string;
    description: string;
};

export type ServiceSample = {
    serviceSlug: string;
    label: string;
    /** null uses ImagePlaceholder */
    previewImage: string | null;
};

export type WorkProject = {
    id: string;
    slug: string;
    title: string;
    client: string;
    industry: string;
    services: ServiceCategory[];
    excerpt: string;
    challenge: string;
    approach: string;
    output: string;
    platform: string;
    result: string;
    metrics: [Metric, Metric];
    /** null until the user drops in a real image */
    coverImage: string | null;
    gallery: (string | null)[];
    videoUrl?: string | null;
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

export type CreatorQuote = {
    name: string;
    role: string;
    quote: string;
};

export type CatalogItemType = "static" | "video" | "ai-ugc";

export type CatalogItem = {
    id: string;
    type: CatalogItemType;
    label?: string;
    imageUrl: string | null;
    videoUrl: string | null;
};

export type PackageHighlight = {
    title: string;
    description: string;
    priceLabel: string;
    ctaLabel: string;
    href?: string;
};

/** @deprecated Use WorkProject — kept for gradual migration */
export type CaseStudy = WorkProject;
