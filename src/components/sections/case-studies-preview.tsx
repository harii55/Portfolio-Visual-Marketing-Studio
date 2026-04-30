"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { CaseStudyCard } from "@/components/ui/case-study-card";
import { caseStudies } from "@/data/case-studies";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

/**
 * Homepage preview of the 4 case studies — mirrors frosted.co's
 * "See the Impact for Yourself" grid. Links to /case-studies for the full list.
 */
export function CaseStudiesPreview() {
    const preview = caseStudies.slice(0, 4);

    return (
        <Section>
            {/* Header */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.1)}
                className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
            >
                <div>
                    <motion.span
                        variants={fadeUp}
                        className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block"
                    >
                        Case Studies
                    </motion.span>
                    <motion.h2
                        variants={fadeUp}
                        className="text-4xl md:text-6xl font-serif text-white leading-tight"
                    >
                        See the impact<br />
                        <span className="italic text-white/50">for yourself.</span>
                    </motion.h2>
                </div>

                <motion.div variants={fadeUp}>
                    <Link
                        href="/case-studies"
                        className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white border-b border-white/20 hover:border-white pb-1 transition-all duration-200"
                    >
                        See all case studies
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                </motion.div>
            </motion.div>

            {/* Grid */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.1)}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
                {preview.map((cs) => (
                    <motion.div key={cs.id} variants={fadeUp}>
                        <CaseStudyCard caseStudy={cs} />
                    </motion.div>
                ))}
            </motion.div>
        </Section>
    );
}
