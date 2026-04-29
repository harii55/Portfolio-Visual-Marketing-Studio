"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type AnimatedLinkProps = {
    href: string;
    children: React.ReactNode;
    /** Opens in a new tab + adds rel="noopener noreferrer". */
    external?: boolean;
    size?: "md" | "lg";
    className?: string;
};

/**
 * Underlined link with a hover-shifted arrow. Used for primary CTAs in
 * the hero, contact, and gallery sections — the visual treatment is
 * identical so it lives here, not in N copies.
 */
export function AnimatedLink({
    href,
    children,
    external = false,
    size = "lg",
    className,
}: AnimatedLinkProps) {
    const sizeClasses =
        size === "lg" ? "text-2xl md:text-3xl" : "text-lg md:text-xl";

    return (
        <motion.a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            whileHover={{ scale: 1.02 }}
            className={cn(
                "group inline-flex items-center gap-4 text-white border-b-2 border-white/30 pb-2",
                "hover:border-accent hover:text-accent transition-all duration-300",
                sizeClasses,
                className,
            )}
        >
            <span>{children}</span>
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </motion.a>
    );
}
