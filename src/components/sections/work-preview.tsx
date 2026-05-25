"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { WorkCard } from "@/components/ui/work-card";
import { workProjects } from "@/data/work";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

/**
 * Captured-style "Check out my work" portfolio preview grid.
 */
export function WorkPreview() {
    const preview = workProjects.slice(0, 4);

    return (
        <Section>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.1)}
                className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14"
            >
                <div>
                    <motion.span
                        variants={fadeUp}
                        className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block"
                    >
                        Portfolio
                    </motion.span>
                    <motion.h2
                        variants={fadeUp}
                        className="text-4xl md:text-6xl font-serif text-white leading-tight"
                    >
                        Check out <span className="italic text-white/50">my work.</span>
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        className="text-muted font-light mt-4 max-w-md"
                    >
                        Image-led case studies with the performance numbers up front.
                    </motion.p>
                </div>
                <motion.div variants={fadeUp}>
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors group"
                    >
                        View all work
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                </motion.div>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.1)}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            >
                {preview.map((project) => (
                    <motion.div key={project.id} variants={fadeUp}>
                        <WorkCard project={project} variant="case-study-preview" />
                    </motion.div>
                ))}
            </motion.div>
        </Section>
    );
}
