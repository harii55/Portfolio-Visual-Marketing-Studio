import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
    id?: string;
    /** Disable default vertical padding for full-bleed sections (e.g. hero). */
    flush?: boolean;
    spacing?: "default" | "compact" | "pageHero" | "cta";
    width?: "default" | "narrow" | "full";
};

const spacingClasses = {
    default: "py-20 px-4 sm:py-24 md:py-32 md:px-12 lg:px-20",
    compact: "py-16 px-4 sm:py-20 md:py-24 md:px-12 lg:px-20",
    pageHero: "pt-28 pb-10 px-4 sm:pt-32 md:pt-40 md:pb-16 md:px-12 lg:px-20",
    cta: "py-16 px-4 sm:py-20 md:py-24 md:px-12 lg:px-20",
};

const widthClasses = {
    default: "max-w-[1800px]",
    narrow: "max-w-5xl",
    full: "max-w-none",
};

/**
 * Page section wrapper enforcing the studio's max-width, gutters, and
 * vertical rhythm. Composes via `className` for variations rather than
 * proliferating props.
 */
export function Section({
    id,
    flush = false,
    spacing = "default",
    width = "default",
    className,
    children,
    ...rest
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                "relative w-full bg-background",
                !flush && spacingClasses[spacing],
                className,
            )}
            {...rest}
        >
            {flush ? children : (
                <div className={cn(widthClasses[width], "mx-auto w-full")}>{children}</div>
            )}
        </section>
    );
}
