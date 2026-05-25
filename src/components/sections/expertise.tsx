"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { differentiators } from "@/data/differentiators";
import { services } from "@/data/services";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

/**
 * Our Expertise (all services) + What makes us different (PDF page 3).
 */
export function Expertise() {
    return (
        <Section id="expertise">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.1)}
                className="mb-16"
            >
                <motion.span
                    variants={fadeUp}
                    className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block"
                >
                    Service Index
                </motion.span>
                <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-6xl font-serif text-foreground leading-tight"
                >
                    Explore the five <br />
                    <span className="italic text-muted">creative engines.</span>
                </motion.h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={staggerContainer(0.08)}
                    className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                    {services.map((service) => (
                        <motion.div key={service.slug} variants={fadeUp}>
                            <Link
                                href={`/expertise/${service.slug}`}
                                className="group block p-6 rounded-2xl border border-border-subtle bg-surface/60 hover:border-border-hover transition-colors h-full"
                            >
                                <h3 className="text-lg font-serif text-foreground group-hover:text-accent transition-colors mb-2">
                                    {service.title}
                                </h3>
                                <p className="text-muted text-sm font-light leading-relaxed line-clamp-2">
                                    {service.tagline}
                                </p>
                                <span className="inline-flex items-center gap-1 mt-4 text-xs uppercase tracking-widest text-muted group-hover:text-accent transition-colors">
                                    Learn more
                                    <ArrowUpRight className="w-3 h-3" />
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.aside
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={staggerContainer(0.12)}
                    className="lg:col-span-1"
                >
                    <motion.span
                        variants={fadeUp}
                        className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block"
                    >
                        What makes us different
                    </motion.span>
                    <ul className="space-y-8">
                        {differentiators.map((d, i) => (
                            <motion.li key={d.title} variants={fadeUp}>
                                <span className="text-white/20 text-sm font-mono block mb-2">
                                    0{i + 1}
                                </span>
                                <h4 className="text-xl font-serif text-white mb-2">
                                    {d.title}
                                </h4>
                                <p className="text-muted text-sm font-light leading-relaxed">
                                    {d.description}
                                </p>
                            </motion.li>
                        ))}
                    </ul>
                </motion.aside>
            </div>
        </Section>
    );
}
