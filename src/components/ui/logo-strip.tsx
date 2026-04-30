/**
 * Placeholder logo strip for the "Trusted By" section.
 * Replace the placeholder items with real `<Image />` tags (or an SVG import)
 * when brand logos are available. The count and labels are driven by props so
 * the component doesn't need to change when content is updated.
 */

type LogoStripProps = {
    /** Number of placeholder slots to render */
    count?: number;
    /** Labels for each slot — used as accessible alt text when real images arrive */
    labels?: string[];
};

export function LogoStrip({
    count = 6,
    labels = [],
}: LogoStripProps) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    aria-label={labels[i] ?? `Partner brand ${i + 1}`}
                    className="w-28 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center"
                >
                    <span className="text-white/20 text-xs font-light tracking-widest uppercase">
                        {labels[i] ?? "Brand"}
                    </span>
                </div>
            ))}
        </div>
    );
}
