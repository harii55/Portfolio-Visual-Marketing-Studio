"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { expertiseNav } from "@/config/navigation";

type ExpertiseMegaMenuProps = {
    isOpen: boolean;
};

/**
 * Dropdown mega-menu for the "Services" nav item.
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
                    className="menu-card absolute top-full left-1/2 z-50 mt-2 max-h-[70vh] w-[min(520px,90vw)] -translate-x-1/2 overflow-y-auto p-6"
                >
                    <ul className="space-y-2">
                        {expertiseNav.map((item) => (
                            <li key={item.slug}>
                                <a
                                    href={item.href}
                                    className="group flex items-start justify-between gap-4 rounded-xl border border-transparent p-4 transition-colors duration-150 hover:border-border-subtle hover:bg-surface/70"
                                >
                                    <div>
                                        <p className="mb-1 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                                            {item.label}
                                        </p>
                                        <p className="text-muted text-xs font-light leading-relaxed">
                                            {item.tagline}
                                        </p>
                                    </div>
                                    <ArrowUpRight className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
