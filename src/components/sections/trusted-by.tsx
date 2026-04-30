"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { LogoStrip } from "@/components/ui/logo-strip";
import { defaultViewport, fadeUp } from "@/lib/animations";

/**
 * "Brands That Trust Us" logo bar. Add real brand logos to `LogoStrip`
 * (or replace with an array of `<Image />` tags) when assets are ready.
 */
export function TrustedBy() {
    return (
        <Section className="py-20">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeUp}
                className="text-center mb-12"
            >
                <span className="text-white/30 text-xs uppercase tracking-[0.3em]">
                    Brands That Trust Us
                </span>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeUp}
            >
                <LogoStrip count={6} />
            </motion.div>
        </Section>
    );
}
