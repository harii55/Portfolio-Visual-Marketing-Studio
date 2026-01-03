"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
    return (
        <section className="min-h-screen py-32 px-4 md:px-12 lg:px-20 bg-background flex flex-col justify-between">
            <div className="max-w-[1800px] mx-auto w-full flex-1 flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-12 block">
                        Start a Project
                    </span>

                    <h2 className="text-[8vw] md:text-[6vw] leading-[1] font-serif text-white mb-16">
                        Let's create <br />
                        <span className="italic text-white/40">something unforgettable.</span>
                    </h2>

                    <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                        <motion.a
                            href="mailto:hello@visualperformance.co"
                            whileHover={{ scale: 1.02 }}
                            className="group inline-flex items-center gap-4 text-2xl md:text-3xl text-white border-b-2 border-white/30 pb-2 hover:border-accent hover:text-accent transition-all duration-300"
                        >
                            <span>hello@visualperformance.co</span>
                            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </motion.a>

                        <motion.a
                            href="#"
                            whileHover={{ scale: 1.02 }}
                            className="group inline-flex items-center gap-4 text-2xl md:text-3xl text-white border-b-2 border-white/30 pb-2 hover:border-accent hover:text-accent transition-all duration-300"
                        >
                            <span>Book a Discovery Call</span>
                            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Footer */}
            <footer className="max-w-[1800px] mx-auto w-full pt-24 border-t border-white/10 mt-24">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <p className="text-white font-serif text-xl mb-2">Visual Performance</p>
                        <p className="text-muted text-sm">Creative + Ads. Under one roof.</p>
                    </div>

                    <div className="flex gap-12 text-sm text-muted uppercase tracking-widest">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>

                    <p className="text-xs text-muted">
                        &copy; 2026 Visual Performance Marketing. All rights reserved.
                    </p>
                </div>
            </footer>
        </section>
    );
}
