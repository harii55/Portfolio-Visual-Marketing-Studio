import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
    id?: string;
    /** Disable default vertical padding for full-bleed sections (e.g. hero). */
    flush?: boolean;
};

/**
 * Page section wrapper enforcing the studio's max-width, gutters, and
 * vertical rhythm. Composes via `className` for variations rather than
 * proliferating props.
 */
export function Section({
    id,
    flush = false,
    className,
    children,
    ...rest
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                "relative w-full bg-background",
                !flush && "py-32 px-4 md:px-12 lg:px-20",
                className,
            )}
            {...rest}
        >
            {flush ? children : (
                <div className="max-w-[1800px] mx-auto w-full">{children}</div>
            )}
        </section>
    );
}
