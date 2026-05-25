"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { expertiseNav } from "@/config/navigation";

type ExpertiseMegaMenuProps = {
    isOpen: boolean;
};

/**
 * Dropdown mega-menu for the "Expertise" nav item.
 * Each row shows the service title + tagline and links to its slug page.
 * Animated in/out with Framer Motion — the parent Navbar toggles `isOpen`.
 */
export function ExpertiseMegaMenu({ isOpen }: ExpertiseMegaMenuProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(520px,90vw)] max-h-[70vh] overflow-y-auto bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl z-50"
                >
                    <ul className="space-y-2">
                        {expertiseNav.map((item) => (
                            <li key={item.slug}>
                                <a
                                    href={item.href}
                                    className="group flex items-start justify-between gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors duration-150"
                                >
                                    <div>
                                        <p className="text-white font-medium text-sm mb-1 group-hover:text-accent transition-colors">
                                            {item.label}
                                        </p>
                                        <p className="text-muted text-xs font-light leading-relaxed">
                                            {item.tagline}
                                        </p>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-0.5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
