import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
    {
        quote:
            "Working with the team was seamless. They turned our chaotic campaign ideas into scroll-stopping ads that actually converted. The results in the first month were better than anything we had seen from our previous agency.",
        author: {
            name: "Sarah & John",
            role: "Founders, Ethereal Beauty",
            avatar:
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
        },
        rating: 5,
    },
    {
        quote:
            "We had tried three different creative agencies before. None of them understood performance the way this team does. They don't just make things look good — they make things that sell.",
        author: {
            name: "Marcus T.",
            role: "CMO, Urban Threads",
            avatar:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
        },
        rating: 5,
    },
    {
        quote:
            "From briefing to live ads in under a week. The creative quality blew us away, and the ROAS spoke for itself. We have not looked back since the first campaign.",
        author: {
            name: "Priya M.",
            role: "CEO, Daily Ritual",
            avatar:
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
        },
        rating: 5,
    },
];

/** Backwards-compat for any component still importing the old single-item export */
export const featuredTestimonial = testimonials[0];
