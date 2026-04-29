"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Testimonial } from "@/types";

type TestimonialCardProps = {
    testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
    const { quote, author, rating } = testimonial;

    return (
        <motion.figure
            whileHover={{ y: -5 }}
            className="bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6 hover:border-accent/30 transition-colors duration-300"
        >
            <div className="flex items-center gap-4">
                <div className="relative">
                    <Image
                        src={author.avatar}
                        alt={`${author.name} avatar`}
                        width={56}
                        height={56}
                        className="w-14 h-14 rounded-full object-cover border border-white/10"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-accent rounded-full p-1">
                        <Star className="w-3 h-3 text-black fill-current" />
                    </div>
                </div>
                <div className="flex flex-col">
                    <div
                        className="flex text-accent mb-1 gap-0.5"
                        aria-label={`${rating} out of 5 stars`}
                    >
                        {Array.from({ length: rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                    </div>
                    <span className="text-xs text-muted tracking-wider uppercase">
                        {rating.toFixed(1)} / 5.0 Rating
                    </span>
                </div>
            </div>

            <blockquote className="text-xl font-serif italic text-white/90 leading-relaxed">
                &ldquo;{quote}&rdquo;
            </blockquote>

            <figcaption className="pt-4 border-t border-white/5 text-sm text-muted">
                <span className="text-white font-medium block text-base">
                    {author.name}
                </span>
                {author.role}
            </figcaption>
        </motion.figure>
    );
}
