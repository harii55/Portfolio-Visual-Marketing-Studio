"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";

export default function Philosophy() {
    return (
        <section className="py-32 md:py-40 px-4 md:px-12 lg:px-20 bg-background relative overflow-hidden">
            {/* Subtle Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />

            <div className="max-w-[1800px] mx-auto relative z-10">
                {/* Large Editorial Headline */}
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-[7vw] md:text-[5vw] leading-[1.1] font-sans font-medium tracking-tight mb-24 text-white max-w-6xl"
                >
                    We capture the <span className="font-serif italic text-accent">raw essence</span>, the{" "}
                    <span className="font-serif italic text-accent">untold stories</span>, and the{" "}
                    <span className="font-serif italic text-accent">visual pulse</span> that makes your brand unforgettable.
                </motion.h2>

                {/* Bento-Style Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
                >
                    {/* Column 1: Narrative Text + Large Portrait */}
                    <div className="md:col-span-4 flex flex-col gap-8">
                        {/* Narrative Text */}
                        <div className="space-y-6 text-lg md:text-xl text-muted font-light leading-relaxed">
                            <p>
                                Whether you're launching a new product, rebranding, or scaling your ad spend, we're here to ensure your visual identity keeps up.
                            </p>
                            <p>
                                We don't just create assets; we curate a feeling. Let's tell your story through timeless visuals and data-backed strategy.
                            </p>
                        </div>

                        {/* Large Portrait Image */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.5 }}
                            className="relative overflow-hidden aspect-[3/4] mt-4 rounded-sm group cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
                                alt="Creative Director"
                                className="w-full h-full object-cover transition-all duration-700 scale-100 group-hover:scale-105"
                            />
                        </motion.div>
                    </div>

                    {/* Column 2: Testimonial Card */}
                    <div className="md:col-span-4 flex flex-col gap-8">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6 hover:border-accent/30 transition-colors duration-300"
                        >
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
                                        alt="Client Avatar"
                                        className="w-14 h-14 rounded-full object-cover border border-white/10"
                                    />
                                    <div className="absolute -bottom-1 -right-1 bg-accent rounded-full p-1">
                                        <Star className="w-3 h-3 text-black fill-current" />
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <div className="flex text-accent mb-1 gap-0.5">
                                        {[1, 2, 3, 4, 5].map((_, i) => (
                                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                                        ))}
                                    </div>
                                    <span className="text-xs text-muted tracking-wider uppercase">5.0 / 5.0 Rating</span>
                                </div>
                            </div>

                            <blockquote className="text-xl font-serif italic text-white/90 leading-relaxed">
                                "Working with the team was seamless. They turned our chaotic ideas into a gallery of memories that we will cherish forever."
                            </blockquote>

                            <div className="pt-4 border-t border-white/5">
                                <p className="text-sm text-muted">
                                    <span className="text-white font-medium block text-base">Sarah & John</span>
                                    Founders of Ethereal
                                </p>
                            </div>
                        </motion.div>

                        {/* Check out my work link */}
                        <a
                            href="#work"
                            className="group flex items-center justify-between border-b border-white/20 pb-4 mt-4 hover:border-accent transition-colors duration-300"
                        >
                            <span className="text-2xl font-serif italic text-white group-hover:text-accent transition-colors">Check out my work</span>
                            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                                <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black group-hover:rotate-45 transition-transform duration-300" />
                            </div>
                        </a>
                    </div>

                    {/* Column 3: Stacked Cards */}
                    <div className="md:col-span-4 flex flex-col gap-6">
                        {/* Available for Work Card */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="relative overflow-hidden rounded-2xl aspect-[4/5] group cursor-pointer"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
                                alt="Team Member"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Badge */}
                            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                </span>
                                <span className="text-xs font-bold text-black uppercase tracking-wide">Available for work</span>
                            </div>

                            {/* Hover Overlay Text */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                                <p className="text-white font-serif italic text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Let's create magic together.</p>
                            </div>
                        </motion.div>

                        {/* CTA Card + Image Collage Row */}
                        <div className="grid grid-cols-2 gap-6">
                            {/* Image Collage */}
                            <motion.div
                                whileHover={{ rotate: -2 }}
                                className="relative overflow-hidden rounded-2xl aspect-square border border-white/10"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=400&auto=format&fit=crop"
                                    alt="Work Sample"
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </motion.div>

                            {/* CTA Card */}
                            <motion.div
                                whileHover={{ rotate: 2 }}
                                className="bg-accent text-black rounded-2xl p-5 flex flex-col justify-between cursor-pointer group"
                            >
                                <div>
                                    <h4 className="text-lg font-bold leading-tight mb-2">Ready to start?</h4>
                                    <p className="text-xs font-medium opacity-80 leading-relaxed">
                                        Book your session today.
                                    </p>
                                </div>
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center self-end group-hover:scale-110 transition-transform">
                                    <ArrowUpRight className="w-4 h-4 text-white" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
