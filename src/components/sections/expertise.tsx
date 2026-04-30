"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { ExpertiseCard } from "@/components/ui/expertise-card";
import { services } from "@/data/services";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

/**
 * "What We're Good At" / Expertise section — 3-column grid mirroring
 * frosted.co's expertise block. Each card links to its dedicated slug page.
 */
export function Expertise() {
    return (
        <Section>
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
                    Our Expertise
                </motion.span>
                <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-6xl font-serif text-white leading-tight"
                >
                    What we&apos;re <br />
                    <span className="italic text-white/50">good at.</span>
                </motion.h2>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.12)}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                {services.map((service) => (
                    <motion.div key={service.slug} variants={fadeUp}>
                        <ExpertiseCard service={service} />
                    </motion.div>
                ))}
            </motion.div>
        </Section>
    );
}
