"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { expertiseNav, mainNav } from "@/config/navigation";
import { useScrolledPast } from "@/hooks/use-scroll-position";
import { BookCallButton } from "@/components/ui/book-call-button";
import { ExpertiseMegaMenu } from "@/components/layout/expertise-mega-menu";
import { cn } from "@/lib/utils";

/**
 * Sticky top navbar — mirrors the frosted.co layout:
 *   [Logo]       [About | Work | Services ▾]       [Order Now]
 *
 * Services triggers a mega-menu dropdown. The "Order Now" button on
 * the right is always visible — it's the primary conversion action.
 */
export function Navbar() {
    const scrolled = useScrolledPast(50);
    const [expertiseOpen, setExpertiseOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled
                    ? "bg-background/85 backdrop-blur-md py-4 border-b border-border-subtle"
                    : "bg-transparent py-6",
            )}
        >
            <div className="max-w-[1800px] mx-auto px-4 md:px-12 lg:px-20 flex items-center justify-between gap-4 md:gap-8">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex-shrink-0 text-lg font-bold tracking-wider text-foreground transition-colors hover:text-accent"
                >
                    {siteConfig.shortName.toUpperCase()}
                </Link>

                {/* Center nav */}
                <ul className="hidden md:flex items-center gap-2">
                    {mainNav.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="rounded-lg px-4 py-2 text-sm font-light uppercase tracking-widest text-muted transition-colors hover:bg-surface-glass hover:text-foreground"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}

                    {/* Services with mega-menu */}
                    <li className="relative">
                        <button
                            onMouseEnter={() => setExpertiseOpen(true)}
                            onMouseLeave={() => setExpertiseOpen(false)}
                            onClick={() => setExpertiseOpen((v) => !v)}
                            aria-expanded={expertiseOpen}
                            aria-haspopup="true"
                            className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-light uppercase tracking-widest text-muted transition-colors hover:bg-surface-glass hover:text-foreground"
                        >
                            Services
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

                {/* Right CTA */}
                <div className="flex flex-shrink-0 items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={mobileOpen}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle text-foreground transition-colors hover:border-border-hover hover:bg-surface-glass md:hidden"
                    >
                        {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                    </button>
                    <BookCallButton
                        variant="primary"
                        label="Order Now"
                        className="hidden md:inline-flex"
                    />
                </div>
            </div>

            {mobileOpen && (
                <div className="mx-4 mt-3 rounded-2xl border border-border-subtle bg-background p-4 shadow-2xl shadow-black/60 md:hidden">
                    <div className="grid gap-2">
                        {mainNav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="rounded-xl px-4 py-3 text-sm uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-surface"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <BookCallButton
                        variant="primary"
                        label="Order Now"
                        className="mt-4 w-full px-5 py-3 text-xs"
                    />

                    <div className="mt-4 border-t border-border-subtle pt-4">
                        <p className="micro-label mb-2 px-4 text-accent">Services</p>
                        <div className="grid max-h-[45svh] gap-1 overflow-y-auto pr-1">
                            {expertiseNav.map((item) => (
                                <Link
                                    key={item.slug}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-xl px-4 py-3 transition-colors hover:bg-surface"
                                >
                                    <span className="block text-sm font-medium text-foreground">
                                        {item.label}
                                    </span>
                                    <span className="mt-1 block text-xs leading-relaxed text-muted">
                                        {item.tagline}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </motion.nav>
    );
}
