"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollIndicator } from "@/components/shared/scroll-indicator";
import { BookCallButton } from "@/components/ui/book-call-button";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

const HERO_BACKGROUND_URL =
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop";

/**
 * Top-of-page editorial hero. The primary CTA is the Calendly modal —
 * `BookCallButton` wires this up globally without any prop-drilling.
 */
export function Hero() {
    return (
        <section
            id="home"
            className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        >
            <div className="absolute inset-0 z-0">
                <Image
                    src={HERO_BACKGROUND_URL}
                    alt=""
                    aria-hidden
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background" />
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer(0.15, 0.2)}
                viewport={defaultViewport}
                className="relative z-10 text-center px-4 max-w-7xl mx-auto mt-10"
            >
                <motion.p
                    variants={fadeUp}
                    className="text-xs md:text-sm tracking-[0.4em] uppercase mb-10 text-white/60 font-light"
                >
                    Visual Performance Marketing
                </motion.p>

                <motion.div
                    variants={fadeUp}
                    className="flex flex-col items-center leading-none mb-8"
                >
                    <h1 className="text-[12vw] md:text-[9vw] font-sans font-black tracking-tighter text-white">
                        VISUALS THAT{" "}
                        <span
                            className="text-transparent"
                            style={{ WebkitTextStroke: "2px white" }}
                        >
                            SELL.
                        </span>
                    </h1>
                    <p
                        aria-hidden
                        className="text-[8vw] md:text-[6vw] font-serif italic text-accent -mt-2 md:-mt-4"
                    >
                        Campaigns that scale.
                    </p>
                </motion.div>

                <motion.p
                    variants={fadeUp}
                    className="mt-10 text-base md:text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed tracking-wide"
                >
                    End-to-end{" "}
                    <span className="text-white italic">creative production</span> and{" "}
                    <span className="text-white font-medium">performance ad management</span>{" "}
                    — under one roof.
                </motion.p>

                <motion.div
                    variants={fadeUp}
                    className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <BookCallButton
                        label="Get Your Free Audit"
                        variant="primary"
                        className="text-sm px-8 py-4"
                    />
                    <Link
                        href="/case-studies"
                        className="text-white/60 hover:text-white text-sm uppercase tracking-widest transition-colors underline underline-offset-4"
                    >
                        See our results
                    </Link>
                </motion.div>
            </motion.div>

            <ScrollIndicator />
        </section>
    );
}
