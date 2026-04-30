"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { BookCallButton } from "@/components/ui/book-call-button";
import { siteConfig } from "@/config/site";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

/**
 * Full-bleed "Book a discovery call" closing CTA.
 * This is the highest-priority conversion section on the page — it is large,
 * prominent, and keeps the primary action as the only choice.
 */
export function BigCTA() {
    return (
        <Section id="contact" className="py-32 md:py-48 text-center overflow-hidden relative">
            {/* Ambient glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]" />
            </div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.12)}
                className="relative z-10 max-w-4xl mx-auto"
            >
                <motion.span
                    variants={fadeUp}
                    className="text-accent text-xs tracking-[0.3em] uppercase mb-8 block"
                >
                    Want to see how we can spark real change?
                </motion.span>

                <motion.h2
                    variants={fadeUp}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05] mb-10"
                >
                    Let&apos;s build <br />
                    <span className="italic text-white/30">lasting growth.</span>
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    className="text-lg text-muted font-light leading-relaxed max-w-xl mx-auto mb-12"
                >
                    Book a complimentary 30-minute discovery call. We&apos;ll audit
                    your current creative, identify the biggest growth lever, and show
                    you exactly what we&apos;d do differently.
                </motion.p>

                <motion.div
                    variants={fadeUp}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <BookCallButton
                        label="Get Your Complimentary Audit"
                        variant="primary"
                        className="text-base px-10 py-4"
                    />
                    <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="text-white/40 hover:text-white text-sm transition-colors underline underline-offset-4"
                    >
                        Or email us directly
                    </a>
                </motion.div>
            </motion.div>
        </Section>
    );
}
