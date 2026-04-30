"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

const TICKER_ITEMS = [
    "AI Creative Campaigns",
    "Performance Ads",
    "Social Media Management",
    "End-to-End Production",
    "Data-Driven Creative",
];

/**
 * "Our Mission" section — mirrors frosted.co's scrolling-ticker + statement layout.
 * Communicates what we do and who we do it for in one clear paragraph.
 */
export function Mission() {
    return (
        <Section id="about" className="py-24 md:py-32 overflow-hidden">
            {/* Scrolling ticker */}
            <div className="relative mb-20 overflow-hidden">
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="flex gap-8 whitespace-nowrap"
                >
                    {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                        <span
                            key={i}
                            className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/20 font-light flex items-center gap-8"
                        >
                            {item}
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent opacity-50" />
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Mission statement */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={staggerContainer(0.15)}
                className="max-w-5xl"
            >
                <motion.span
                    variants={fadeUp}
                    className="text-accent text-xs tracking-[0.3em] uppercase mb-8 block"
                >
                    Our Mission
                </motion.span>

                <motion.h2
                    variants={fadeUp}
                    className="text-3xl md:text-5xl lg:text-6xl font-serif font-light leading-[1.15] text-white mb-10"
                >
                    We champion bold brands to{" "}
                    <span className="italic text-accent">spark movements</span> and
                    drive real change in their audience.
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-3xl"
                >
                    We help D2C brands turn ad spend into compound growth — by pairing
                    scroll-stopping creative with end-to-end campaign management. One
                    team handles concept, production, and media buying. Ads bring
                    customers in. Great creative keeps them coming back.
                </motion.p>
            </motion.div>
        </Section>
    );
}
