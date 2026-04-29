"use client";

import { motion } from "framer-motion";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useScrolledPast } from "@/hooks/use-scroll-position";
import { cn } from "@/lib/utils";

/**
 * Sticky top navigation. Visual treatment switches from transparent to
 * blurred-dark once the user scrolls past the hero. Links come from
 * `config/navigation.ts` — do not hardcode here.
 */
export function Navbar() {
    const scrolled = useScrolledPast(50);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6",
            )}
        >
            <div className="max-w-[1800px] mx-auto px-4 md:px-12 lg:px-20 flex items-center justify-between">
                <a
                    href="#home"
                    className="text-white font-bold text-lg tracking-wider hover:text-accent transition-colors"
                >
                    {siteConfig.shortName.toUpperCase()}
                </a>

                <ul className="flex items-center gap-8 md:gap-12">
                    {mainNav.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                className="text-white/80 hover:text-white text-sm uppercase tracking-widest transition-colors font-light"
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.nav>
    );
}
