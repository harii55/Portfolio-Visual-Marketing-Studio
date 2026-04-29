"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { problemSolutions } from "@/data/problems";
import {
    defaultViewport,
    fadeInLeft,
    fadeUp,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Problem/Solution section with tabbed pivot.
 *
 * Data lives in `@/data/problems` — this component only handles the active
 * tab state and the presentation. Adding or rewording a pivot does not
 * require touching this file.
 */
export function ProblemSolution() {
    const [activeIndex, setActiveIndex] = useState(0);
    const current = problemSolutions[activeIndex];

    return (
        <Section id="approach" className="min-h-screen">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={fadeInLeft}
                    className="lg:sticky lg:top-32"
                >
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">
                        Visual Performance Marketing
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-white mb-8">
                        More than just <br />
                        <span className="italic text-white/50">pretty pictures.</span>
                    </h2>
                    <p className="text-lg text-muted font-light leading-relaxed max-w-md">
                        We bridge the gap between high-end editorial aesthetics and
                        ruthless performance marketing. Your visuals should convert,
                        not just impress.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={fadeUp}
                    className="space-y-6"
                >
                    <div
                        role="tablist"
                        aria-label="Problem and solution pivots"
                        className="flex gap-4 border-b border-white/10 pb-4"
                    >
                        {problemSolutions.map((item, index) => {
                            const isActive = activeIndex === index;
                            return (
                                <button
                                    key={item.id}
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-controls={`pivot-panel-${item.id}`}
                                    onClick={() => setActiveIndex(index)}
                                    className={cn(
                                        "text-4xl md:text-5xl font-serif transition-all duration-300",
                                        isActive
                                            ? "text-white"
                                            : "text-white/20 hover:text-white/40",
                                    )}
                                >
                                    {item.id}
                                </button>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            id={`pivot-panel-${current.id}`}
                            role="tabpanel"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-12 pt-8"
                        >
                            <div className="space-y-4">
                                <span className="text-xs tracking-[0.2em] uppercase text-muted">
                                    The Problem
                                </span>
                                <h3 className="text-3xl md:text-4xl font-sans font-medium text-white">
                                    {current.problem.title}
                                </h3>
                                <p className="text-muted text-lg font-light">
                                    {current.problem.description}
                                </p>
                            </div>

                            <div className="space-y-4 pt-8 border-t border-white/10">
                                <span className="text-xs tracking-[0.2em] uppercase text-muted">
                                    Our Solution
                                </span>
                                <h3 className="text-3xl md:text-4xl font-serif italic text-white">
                                    {current.solution.title}
                                </h3>
                                <p className="text-muted text-lg font-light">
                                    {current.solution.description}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </Section>
    );
}
