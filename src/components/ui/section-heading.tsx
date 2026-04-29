import { cn } from "@/lib/utils";

type SectionHeadingProps = {
    /** Small uppercase label rendered above the headline (a.k.a. eyebrow). */
    eyebrow?: string;
    /** Headline content — accepts ReactNode so callers can mix italic spans. */
    children: React.ReactNode;
    align?: "left" | "center";
    className?: string;
};

/**
 * Standardised "eyebrow + serif headline" pattern used by every section.
 * Centralising it keeps tracking, color, and spacing consistent.
 */
export function SectionHeading({
    eyebrow,
    children,
    align = "left",
    className,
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
                <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6">
                    {eyebrow}
                </span>
            ) : null}
            <h2 className="text-5xl md:text-7xl font-serif text-white leading-[1.05]">
                {children}
            </h2>
        </div>
    );
}
