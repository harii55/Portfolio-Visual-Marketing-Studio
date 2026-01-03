"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const problems = [
    {
        id: "01",
        problem: {
            title: "Production Takes Too Long",
            description: "Shoots take weeks to plan, capture, and edit — by the time they're ready, trends have passed.",
        },
        solution: {
            title: "Campaigns Delivered in Days",
            description: "We move as fast as culture — delivering launch-ready visuals within days, not months.",
        },
    },
    {
        id: "02",
        problem: {
            title: "High Costs, Limited Output",
            description: "Traditional production drains budgets and limits content.",
        },
        solution: {
            title: "Smarter Systems, Greater Scale",
            description: "AI workflows cut costs and multiply creative output — more visuals, same spend.",
        },
    },
    {
        id: "03",
        problem: {
            title: "Inconsistent Visuals",
            description: "Each shoot changes tone, breaking brand identity.",
        },
        solution: {
            title: "Consistency by Design",
            description: "We build repeatable visual systems that maintain tone, story, and quality across every campaign.",
        },
    },
    {
        id: "04",
        problem: {
            title: "Creative Bottlenecks",
            description: "Traditional schedules delay launches and momentum.",
        },
        solution: {
            title: "Creative Freedom, Delivered Fast",
            description: "We give your brand creative independence — ready-to-launch visuals whenever you need them.",
        },
    },
];

export default function ProblemSolution() {
    const [activeIndex, setActiveIndex] = useState(0);
    const current = problems[activeIndex];

    return (
        <section className="min-h-screen py-32 px-4 md:px-12 lg:px-20 bg-background">
            <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                {/* Left Side: Core Messaging */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="sticky top-32"
                >
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">
                        Visual Performance Marketing
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-white mb-8">
                        More than just <br />
                        <span className="italic text-white/50">pretty pictures.</span>
                    </h2>
                    <p className="text-lg text-muted font-light leading-relaxed max-w-md">
                        We bridge the gap between high-end editorial aesthetics and ruthless performance marketing. Your visuals should convert, not just impress.
                    </p>
                </motion.div>

                {/* Right Side: Interactive Tabs */}
                <div className="space-y-6">
                    {/* Tab Navigation */}
                    <div className="flex gap-4 border-b border-white/10 pb-4">
                        {problems.map((item, index) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveIndex(index)}
                                className={`text-4xl md:text-5xl font-serif transition-all duration-300 ${activeIndex === index
                                        ? "text-white"
                                        : "text-white/20 hover:text-white/40"
                                    }`}
                            >
                                {item.id}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-12 pt-8"
                        >
                            {/* The Problem */}
                            <div className="space-y-4">
                                <span className="text-xs tracking-[0.2em] uppercase text-muted">The Problem</span>
                                <h3 className="text-3xl md:text-4xl font-sans font-medium text-white">
                                    {current.problem.title}
                                </h3>
                                <p className="text-muted text-lg font-light">
                                    {current.problem.description}
                                </p>
                            </div>

                            {/* Our Solution */}
                            <div className="space-y-4 pt-8 border-t border-white/10">
                                <span className="text-xs tracking-[0.2em] uppercase text-muted">Our Solution</span>
                                <h3 className="text-3xl md:text-4xl font-serif italic text-white">
                                    {current.solution.title}
                                </h3>
                                <p className="text-muted text-lg font-light">
                                    {current.solution.description}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
