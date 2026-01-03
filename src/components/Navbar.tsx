"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-[1800px] mx-auto px-4 md:px-12 lg:px-20 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="text-white font-bold text-lg tracking-wider hover:text-accent transition-colors">
                    VISUAL MARKETER
                </a>

                {/* Navigation Links */}
                <div className="flex items-center gap-8 md:gap-12">
                    <a
                        href="#home"
                        className="text-white/80 hover:text-white text-sm uppercase tracking-widest transition-colors font-light"
                    >
                        Home
                    </a>
                    <a
                        href="#work"
                        className="text-white/80 hover:text-white text-sm uppercase tracking-widest transition-colors font-light"
                    >
                        Work
                    </a>
                    <a
                        href="#contact"
                        className="text-white/80 hover:text-white text-sm uppercase tracking-widest transition-colors font-light"
                    >
                        Contact
                    </a>
                </div>
            </div>
        </motion.nav>
    );
}
