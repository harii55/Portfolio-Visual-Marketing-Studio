import { cn } from "@/lib/utils";

type SectionHeadingProps = {
    /** Small uppercase label rendered above the headline (a.k.a. eyebrow). */
    eyebrow?: string;
    /** Headline content — accepts ReactNode so callers can mix italic spans. */
    children: React.ReactNode;
    body?: React.ReactNode;
    align?: "left" | "center";
    size?: "sm" | "md" | "lg" | "xl";
    className?: string;
    eyebrowClassName?: string;
    headingClassName?: string;
    bodyClassName?: string;
};

const sizeClasses = {
    sm: "[--display-size:clamp(2rem,4vw,3rem)]",
    md: "[--display-size:clamp(2.25rem,5vw,4rem)]",
    lg: "[--display-size:clamp(2.5rem,6vw,5rem)]",
    xl: "[--display-size:clamp(3rem,8vw,7rem)]",
};

/**
 * Standardised "eyebrow + serif headline" pattern used by every section.
 * Centralising it keeps tracking, color, and spacing consistent.
 */
export function SectionHeading({
    eyebrow,
    children,
    body,
    align = "left",
    size = "lg",
    className,
    eyebrowClassName,
    headingClassName,
    bodyClassName,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                "flex flex-col",
                align === "center" ? "items-center text-center" : "items-start text-left",
                className,
            )}
        >
            {eyebrow ? (
                <span className={cn("eyebrow mb-4 block text-accent", eyebrowClassName)}>
                    {eyebrow}
                </span>
            ) : null}
            <h2
                className={cn(
                    "text-display text-foreground",
                    sizeClasses[size],
                    headingClassName,
                )}
            >
                {children}
            </h2>
            {body ? (
                <p
                    className={cn(
                        "mt-5 max-w-2xl text-body text-muted",
                        align === "center" && "mx-auto",
                        bodyClassName,
                    )}
                >
                    {body}
                </p>
            ) : null}
        </div>
    );
}
