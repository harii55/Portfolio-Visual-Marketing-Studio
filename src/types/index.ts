/**
 * Shared application types.
 *
 * Keep this file small and import-safe. Domain-specific types live next
 * to their data file (e.g. `data/campaigns.ts`) and re-export from here.
 */

export type NavItem = {
    label: string;
    href: string;
};

export type SocialLink = {
    label: string;
    href: string;
};

export type ProblemSolutionItem = {
    id: string;
    problem: {
        title: string;
        description: string;
    };
    solution: {
        title: string;
        description: string;
    };
};

export type Campaign = {
    id: string;
    name: string;
    brand: string;
    challenge: string;
    approach: string;
    output: string;
    platform: string;
    result: string;
    images: string[];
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
