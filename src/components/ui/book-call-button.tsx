"use client";

import { useBooking } from "@/components/providers/cal-provider";
import { cn } from "@/lib/utils";

type BookCallButtonProps = {
    label?: string;
    variant?: "primary" | "secondary" | "link";
    className?: string;
};

/**
 * Primary site-wide CTA. Opens Cal.com booking modal via CalProvider.
 */
export function BookCallButton({
    label = "Book a Call",
    variant = "primary",
    className,
}: BookCallButtonProps) {
    const { openBooking } = useBooking();

    return (
        <button
            type="button"
            onClick={openBooking}
            className={cn(
                "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer",
                variant === "primary" &&
                    "bg-foreground text-background px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.12em] hover:opacity-90 active:scale-95",
                variant === "secondary" &&
                    "border border-foreground text-foreground px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.12em] hover:bg-foreground hover:text-background active:scale-95",
                variant === "link" &&
                    "text-foreground text-base underline underline-offset-4 hover:opacity-70",
                className,
            )}
        >
            {label}
        </button>
    );
}
