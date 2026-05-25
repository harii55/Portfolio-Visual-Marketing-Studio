"use client";

import { motion } from "framer-motion";

const STATIC_ITEMS = [
    "Static Creatives",
    "Feed Ads",
    "Story Ads",
    "Catalogue",
    "Headline-first",
    "Scroll-stoppers",
    "Meta Static",
    "Pinterest Pin",
];

const VIDEO_ITEMS = [
    "Video Creatives",
    "AI UGC",
    "Product Video",
    "Voiceover",
    "Motion Graphics",
    "TikTok Native",
    "Hook Engineering",
    "Cold Traffic",
];

function MarqueeRow({
    items,
    direction = "left",
    duration = 50,
    label,
}: {
    items: string[];
    direction?: "left" | "right";
    duration?: number;
    label: string;
}) {
    const doubled = [...items, ...items];
    const from = direction === "left" ? "0%" : "-50%";
    const to = direction === "left" ? "-50%" : "0%";

    return (
        <div className="relative py-6 overflow-hidden border-y border-white/5">
            <span className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 z-10 text-[10px] uppercase tracking-[0.3em] text-accent/80 bg-background/80 px-2 py-1 rounded">
                {label}
            </span>
            <motion.div
                animate={{ x: [from, to] }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
                className="flex gap-12 whitespace-nowrap pl-32"
            >
                {doubled.map((item, i) => (
                    <span
                        key={`${item}-${i}`}
                        className="text-2xl md:text-4xl font-serif text-white/15 hover:text-white/25 transition-colors"
                    >
                        {item}
                        <span className="mx-8 text-accent/30">·</span>
                    </span>
                ))}
            </motion.div>
        </div>
    );
}

/**
 * Dual slow marquees — Static Creatives and Video Creatives (Huecco page 1).
 */
export function CreativeMarquee() {
    return (
        <section className="w-full bg-background" aria-label="Creative categories">
            <MarqueeRow items={STATIC_ITEMS} label="Static" direction="left" duration={55} />
            <MarqueeRow items={VIDEO_ITEMS} label="Video" direction="right" duration={48} />
        </section>
    );
}
