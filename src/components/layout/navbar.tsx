"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/config/navigation";
import { useScrolledPast } from "@/hooks/use-scroll-position";
import { BookCallButton } from "@/components/ui/book-call-button";
import { ExpertiseMegaMenu } from "@/components/layout/expertise-mega-menu";
import { cn } from "@/lib/utils";

/**
 * Sticky top navbar — mirrors the frosted.co layout:
 *   [Logo]       [About | Case Studies | Expertise ▾]       [Book a Call]
 *
 * Expertise triggers a mega-menu dropdown. The "Book a Call" button on
 * the right is always visible — it's the primary conversion action.
 */
export function Navbar() {
    const scrolled = useScrolledPast(50);
    const [expertiseOpen, setExpertiseOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled
                    ? "bg-black/85 backdrop-blur-md py-4 border-b border-white/5"
                    : "bg-transparent py-6",
            )}
        >
            <div className="max-w-[1800px] mx-auto px-4 md:px-12 lg:px-20 flex items-center justify-between gap-8">
                {/* Logo */}
                <Link
                    href="/"
                    className="text-white font-bold text-lg tracking-wider hover:text-accent transition-colors flex-shrink-0"
                >
                    {siteConfig.shortName.toUpperCase()}
                </Link>

                {/* Center nav */}
                <ul className="hidden md:flex items-center gap-2">
                    {mainNav.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                className="text-white/70 hover:text-white text-sm uppercase tracking-widest transition-colors font-light px-4 py-2 rounded-lg hover:bg-white/5"
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}

                    {/* Expertise with mega-menu */}
                    <li className="relative">
                        <button
                            onMouseEnter={() => setExpertiseOpen(true)}
                            onMouseLeave={() => setExpertiseOpen(false)}
                            onClick={() => setExpertiseOpen((v) => !v)}
                            aria-expanded={expertiseOpen}
                            aria-haspopup="true"
                            className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm uppercase tracking-widest transition-colors font-light px-4 py-2 rounded-lg hover:bg-white/5"
                        >
                            Expertise
                            <ChevronDown
                                className={cn(
                                    "w-3.5 h-3.5 transition-transform duration-200",
                                    expertiseOpen && "rotate-180",
                                )}
                            />
                        </button>
                        <div
                            onMouseEnter={() => setExpertiseOpen(true)}
                            onMouseLeave={() => setExpertiseOpen(false)}
                        >
                            <ExpertiseMegaMenu isOpen={expertiseOpen} />
                        </div>
                    </li>
                </ul>

                {/* Right CTA — always visible */}
                <div className="flex-shrink-0">
                    <BookCallButton
                        variant="primary"
                        label="Book a Call"
                        className="hidden md:inline-flex"
                    />
                    {/* Mobile: compact version */}
                    <BookCallButton
                        variant="secondary"
                        label="Book a Call"
                        className="md:hidden text-xs px-4 py-2"
                    />
                </div>
            </div>
        </motion.nav>
    );
}
