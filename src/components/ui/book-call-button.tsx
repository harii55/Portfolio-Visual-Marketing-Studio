"use client";

import { useCalendly } from "@/components/providers/calendly-provider";
import { cn } from "@/lib/utils";

type BookCallButtonProps = {
    label?: string;
    variant?: "primary" | "secondary" | "link";
    className?: string;
};

/**
 * The primary site-wide CTA. All three variants call the global Calendly
 * modal — the URL is wired through `CalendlyProvider` so nothing is
 * hardcoded here. Drop this wherever you need a booking touchpoint.
 *
 * primary   → solid accent fill (use on dark backgrounds)
 * secondary → ghost with accent border (use inside cards or light areas)
 * link      → plain underlined text (use in copy blocks)
 */
export function BookCallButton({
    label = "Book a Discovery Call",
    variant = "primary",
    className,
}: BookCallButtonProps) {
    const { openCalendly } = useCalendly();

    return (
        <button
            onClick={openCalendly}
            className={cn(
                "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                variant === "primary" &&
                    "bg-accent text-black px-7 py-3.5 rounded-full text-sm uppercase tracking-widest hover:opacity-90 active:scale-95",
                variant === "secondary" &&
                    "border border-accent text-accent px-7 py-3.5 rounded-full text-sm uppercase tracking-widest hover:bg-accent hover:text-black active:scale-95",
                variant === "link" &&
                    "text-accent text-base underline underline-offset-4 hover:opacity-80",
                className,
            )}
        >
            {label}
        </button>
    );
}
