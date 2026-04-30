"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Section } from "@/components/shared/section";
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
                <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                    What Our Clients Say
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-white">
                    Trusted by brands <br />
                    <span className="italic text-white/50">that demand results.</span>
                </h2>
            </motion.div>

            <div className="relative max-w-4xl">
                <AnimatePresence mode="wait">
                    <motion.figure
                        key={active}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 md:p-12"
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

                        <blockquote className="text-xl md:text-2xl font-serif italic text-white/90 leading-relaxed mb-10">
                            &ldquo;{current.quote}&rdquo;
                        </blockquote>

                        <figcaption className="flex items-center gap-4">
                            <Image
                                src={current.author.avatar}
                                alt={`${current.author.name} photo`}
                                width={48}
                                height={48}
                                className="w-12 h-12 rounded-full object-cover border border-white/10"
                            />
                            <div>
                                <p className="text-white font-medium text-sm">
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
                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        onClick={next}
                        aria-label="Next testimonial"
                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-colors"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="flex gap-2 ml-2">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                aria-label={`Go to testimonial ${i + 1}`}
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${i === active ? "bg-accent scale-125" : "bg-white/20"}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
