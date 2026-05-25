"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/shared/section";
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
        <Section className="py-24 md:py-32 border-y border-white/5">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.1)}
                className="text-center mb-16"
            >
                <motion.span
                    variants={fadeUp}
                    className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block"
                >
                    Proven to convert
                </motion.span>
                <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-5xl font-serif text-white"
                >
                    Viral ad creatives that{" "}
                    <span className="italic text-white/50">drive sales.</span>
                </motion.h2>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.08)}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
            >
                {viralStats.map((stat) => (
                    <motion.div
                        key={stat.label}
                        variants={fadeUp}
                        className="text-center p-8 rounded-2xl border border-white/10 bg-white/[0.02]"
                    >
                        <p className="text-4xl md:text-5xl font-serif text-accent mb-2">
                            {stat.value}
                        </p>
                        <p className="text-muted text-sm uppercase tracking-widest">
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
                        <p className="text-xl md:text-2xl font-serif text-white/90 italic leading-relaxed mb-6">
                            &ldquo;{quote.quote}&rdquo;
                        </p>
                        <footer>
                            <cite className="not-italic text-white font-medium">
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
