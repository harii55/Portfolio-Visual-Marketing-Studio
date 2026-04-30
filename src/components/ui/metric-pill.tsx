import { cn } from "@/lib/utils";
import type { Metric } from "@/types";

type MetricPillProps = Metric & {
    /** large → homepage hero cards; small → inline within case study pages */
    size?: "large" | "small";
    className?: string;
};

/**
 * The Frosted-style "323% Increase in Month 1 Retention" block.
 * Large number on top, descriptive label underneath.
 */
export function MetricPill({
    value,
    label,
    size = "large",
    className,
}: MetricPillProps) {
    return (
        <div className={cn("flex flex-col", className)}>
            <span
                className={cn(
                    "font-serif font-medium text-white leading-none",
                    size === "large" ? "text-4xl md:text-5xl" : "text-2xl",
                )}
            >
                {value}
            </span>
            <span
                className={cn(
                    "text-muted font-light mt-1 leading-tight",
                    size === "large" ? "text-sm" : "text-xs",
                )}
            >
                {label}
            </span>
        </div>
    );
}
