"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/shared/section";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { serviceSamples } from "@/data/service-samples";
import { defaultViewport, fadeUp } from "@/lib/animations";

/**
 * Frosted-style service list — hover reveals sample creatives (PDF page 5).
 */
export function ServicesHoverShowcase() {
    const [active, setActive] = useState(0);
    const sample = serviceSamples[active];

    return (
        <Section className="py-24 md:py-32">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeUp}
                className="mb-12"
            >
                <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                    Samples
                </span>
                <h2 className="text-3xl md:text-5xl font-serif text-foreground">
                    Preview the creative direction.
                </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch min-h-[420px]">
                <ul className="flex flex-col gap-2">
                    {serviceSamples.map((s, i) => (
                        <li key={s.serviceSlug}>
                            <button
                                type="button"
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                className={`w-full text-left px-6 py-5 rounded-xl border transition-all duration-200 ${
                                    active === i
                                        ? "border-accent/50 bg-surface text-foreground"
                                        : "border-transparent text-muted hover:text-foreground hover:bg-surface/60"
                                }`}
                            >
                                <span className="text-lg md:text-xl font-serif">
                                    {s.label}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="relative rounded-2xl overflow-hidden border border-border-subtle bg-surface/60 min-h-[360px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={sample.serviceSlug}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="absolute inset-0"
                        >
                            {sample.previewImage ? (
                                <Image
                                    src={sample.previewImage}
                                    alt={`Sample — ${sample.label}`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            ) : (
                                <ImagePlaceholder
                                    label={`Sample — ${sample.label}`}
                                    aspectClass="aspect-[4/3] h-full min-h-[360px]"
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            <p className="absolute bottom-6 left-6 text-foreground font-serif text-xl">
                                {sample.label}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </Section>
    );
}
