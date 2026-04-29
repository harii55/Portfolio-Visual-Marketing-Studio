"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { AvailabilityBadge } from "@/components/ui/availability-badge";
import { featuredTestimonial } from "@/data/testimonials";
import { defaultViewport, fadeUp } from "@/lib/animations";

const PORTRAIT_IMAGE_URL =
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop";
const TEAM_IMAGE_URL =
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop";
const COLLAGE_IMAGE_URL =
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=400&auto=format&fit=crop";

/**
 * Editorial "philosophy" bento grid: large headline + 3 columns
 * (narrative, testimonial, visual collage). Pure presentation; the
 * testimonial copy is sourced from the data layer.
 */
export function Philosophy() {
    return (
        <Section className="py-32 md:py-40 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />

            <div className="relative z-10">
                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={fadeUp}
                    className="text-[7vw] md:text-[5vw] leading-[1.1] font-sans font-medium tracking-tight mb-24 text-white max-w-6xl"
                >
                    We capture the{" "}
                    <span className="font-serif italic text-accent">raw essence</span>
                    , the{" "}
                    <span className="font-serif italic text-accent">untold stories</span>
                    , and the{" "}
                    <span className="font-serif italic text-accent">visual pulse</span>{" "}
                    that makes your brand unforgettable.
                </motion.h2>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={fadeUp}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
                >
                    <div className="md:col-span-4 flex flex-col gap-8">
                        <div className="space-y-6 text-lg md:text-xl text-muted font-light leading-relaxed">
                            <p>
                                Whether you&apos;re launching a new product, rebranding,
                                or scaling your ad spend, we&apos;re here to ensure your
                                visual identity keeps up.
                            </p>
                            <p>
                                We don&apos;t just create assets; we curate a feeling.
                                Let&apos;s tell your story through timeless visuals and
                                data-backed strategy.
                            </p>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.5 }}
                            className="relative overflow-hidden aspect-[3/4] mt-4 rounded-sm group cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                            <Image
                                src={PORTRAIT_IMAGE_URL}
                                alt="Creative director portrait"
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-all duration-700 scale-100 group-hover:scale-105"
                            />
                        </motion.div>
                    </div>

                    <div className="md:col-span-4 flex flex-col gap-8">
                        <TestimonialCard testimonial={featuredTestimonial} />

                        <a
                            href="#work"
                            className="group flex items-center justify-between border-b border-white/20 pb-4 mt-4 hover:border-accent transition-colors duration-300"
                        >
                            <span className="text-2xl font-serif italic text-white group-hover:text-accent transition-colors">
                                Check out my work
                            </span>
                            <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                                <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black group-hover:rotate-45 transition-transform duration-300" />
                            </span>
                        </a>
                    </div>

                    <div className="md:col-span-4 flex flex-col gap-6">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="relative overflow-hidden rounded-2xl aspect-[4/5] group cursor-pointer"
                        >
                            <Image
                                src={TEAM_IMAGE_URL}
                                alt="Team member at work"
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute top-6 left-6">
                                <AvailabilityBadge />
                            </div>
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                                <p className="text-white font-serif italic text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    Let&apos;s create magic together.
                                </p>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-2 gap-6">
                            <motion.div
                                whileHover={{ rotate: -2 }}
                                className="relative overflow-hidden rounded-2xl aspect-square border border-white/10"
                            >
                                <Image
                                    src={COLLAGE_IMAGE_URL}
                                    alt="Sample of recent work"
                                    fill
                                    sizes="(max-width: 768px) 50vw, 16vw"
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </motion.div>

                            <motion.a
                                href="#contact"
                                whileHover={{ rotate: 2 }}
                                className="bg-accent text-black rounded-2xl p-5 flex flex-col justify-between cursor-pointer group"
                            >
                                <div>
                                    <h4 className="text-lg font-bold leading-tight mb-2">
                                        Ready to start?
                                    </h4>
                                    <p className="text-xs font-medium opacity-80 leading-relaxed">
                                        Book your session today.
                                    </p>
                                </div>
                                <span className="w-8 h-8 bg-black rounded-full flex items-center justify-center self-end group-hover:scale-110 transition-transform">
                                    <ArrowUpRight className="w-4 h-4 text-white" />
                                </span>
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
