"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/testimonials";
import { defaultViewport, fadeUp } from "@/lib/animations";

/**
 * Testimonials carousel. Arrows cycle through each testimonial with a
 * cross-fade transition. Dots below give a quick position indicator.
 */
export function Testimonials() {
    const [active, setActive] = useState(0);
    const total = testimonials.length;

    const prev = () => setActive((i) => (i - 1 + total) % total);
    const next = () => setActive((i) => (i + 1) % total);

    const current = testimonials[active];

    return (
        <Section>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeUp}
                className="mb-12"
            >
                <SectionHeading eyebrow="What Our Clients Say" size="md">
                    Trusted by brands <br />
                    <span className="italic text-muted">that demand results.</span>
                </SectionHeading>
            </motion.div>

            <div className="relative max-w-4xl">
                <AnimatePresence mode="wait">
                    <motion.figure
                        key={active}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="marketing-card p-8 md:p-12"
                    >
                        {/* Stars */}
                        <div
                            className="flex gap-1 text-accent mb-8"
                            aria-label={`${current.rating} out of 5 stars`}
                        >
                            {Array.from({ length: current.rating }).map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                        </div>

                        <blockquote className="mb-10 font-serif text-xl italic leading-relaxed text-foreground md:text-2xl">
                            &ldquo;{current.quote}&rdquo;
                        </blockquote>

                        <figcaption className="flex items-center gap-4">
                            <Image
                                src={current.author.avatar}
                                alt={`${current.author.name} photo`}
                                width={48}
                                height={48}
                                className="h-12 w-12 rounded-full border border-border-subtle object-cover"
                            />
                            <div>
                                <p className="text-sm font-medium text-foreground">
                                    {current.author.name}
                                </p>
                                <p className="text-muted text-xs">{current.author.role}</p>
                            </div>
                        </figcaption>
                    </motion.figure>
                </AnimatePresence>

                {/* Controls */}
                <div className="flex items-center gap-6 mt-8">
                    <button
                        onClick={prev}
                        aria-label="Previous testimonial"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border-muted text-muted transition-colors hover:border-border-hover hover:text-foreground"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        onClick={next}
                        aria-label="Next testimonial"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border-muted text-muted transition-colors hover:border-border-hover hover:text-foreground"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="flex gap-2 ml-2">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                aria-label={`Go to testimonial ${i + 1}`}
                                className={`h-1.5 w-1.5 rounded-full transition-all duration-200 ${i === active ? "scale-125 bg-accent" : "bg-border-muted"}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
