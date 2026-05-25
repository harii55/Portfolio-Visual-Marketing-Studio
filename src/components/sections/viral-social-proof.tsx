"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { creatorQuotes, viralStats } from "@/data/creator-quotes";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

/**
 * Viralecomadz-inspired social proof — stats and creator quotes.
 */
export function ViralSocialProof() {
    const [quoteIndex, setQuoteIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setQuoteIndex((i) => (i + 1) % creatorQuotes.length);
        }, 5000);
        return () => clearInterval(id);
    }, []);

    const quote = creatorQuotes[quoteIndex];

    return (
        <Section spacing="compact" className="border-y border-border-subtle">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.1)}
                className="mb-16"
            >
                <motion.div variants={fadeUp}>
                    <SectionHeading eyebrow="Proven to convert" align="center" size="md">
                        Viral ad creatives that{" "}
                        <span className="italic text-muted">drive sales.</span>
                    </SectionHeading>
                </motion.div>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.08)}
                className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8"
            >
                {viralStats.map((stat) => (
                    <motion.div
                        key={stat.label}
                        variants={fadeUp}
                        className="marketing-card p-8 text-center"
                    >
                        <p className="text-4xl md:text-5xl font-serif text-accent mb-2">
                            {stat.value}
                        </p>
                        <p className="micro-label">
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

            <div className="max-w-3xl mx-auto mb-20 min-h-[140px] relative">
                <AnimatePresence mode="wait">
                    <motion.blockquote
                        key={quote.name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.4 }}
                        className="text-center"
                    >
                        <p className="mb-6 font-serif text-xl italic leading-relaxed text-foreground md:text-2xl">
                            &ldquo;{quote.quote}&rdquo;
                        </p>
                        <footer>
                            <cite className="not-italic text-foreground font-medium">
                                {quote.name}
                            </cite>
                            <p className="text-muted text-sm mt-1">{quote.role}</p>
                        </footer>
                    </motion.blockquote>
                </AnimatePresence>
            </div>

        </Section>
    );
}
