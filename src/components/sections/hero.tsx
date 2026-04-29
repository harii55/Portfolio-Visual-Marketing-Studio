"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollIndicator } from "@/components/shared/scroll-indicator";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

const HERO_BACKGROUND_URL =
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop";

/**
 * Top-of-page editorial hero. Pure presentation: copy lives inline because
 * it's hero-specific (we wouldn't reuse "YOUR STORY Captured" anywhere else),
 * but every animation/style decision is delegated.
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
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background" />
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
                    Art in Focus
                </motion.p>

                <motion.div
                    variants={fadeUp}
                    className="flex flex-col items-center leading-none mb-8"
                >
                    <h1 className="text-[14vw] md:text-[12vw] font-sans font-black tracking-tighter text-white flex items-center gap-4">
                        Y
                        <span className="relative inline-block">
                            <span
                                className="text-transparent"
                                style={{ WebkitTextStroke: "2px white" }}
                            >
                                O
                            </span>
                        </span>
                        UR STORY
                    </h1>
                    <p
                        aria-hidden
                        className="text-[10vw] md:text-[8vw] font-serif italic text-accent -mt-4 md:-mt-8"
                    >
                        Captured
                    </p>
                </motion.div>

                <motion.p
                    variants={fadeUp}
                    className="mt-12 text-base md:text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed tracking-wide"
                >
                    Where{" "}
                    <span className="text-white italic">creative storytelling</span>{" "}
                    meets{" "}
                    <span className="text-white font-medium">
                        data-driven performance
                    </span>
                    .
                    <br className="hidden md:block" />
                    Your complete visual marketing partner.
                </motion.p>
            </motion.div>

            <ScrollIndicator />
        </section>
    );
}
