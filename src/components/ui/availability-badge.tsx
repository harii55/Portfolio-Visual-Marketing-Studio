type AvailabilityBadgeProps = {
    label?: string;
};

/**
 * Pulsing "Available for work" pill. Visual-only, no live data wired up
 * yet — drive the label from a CMS or env flag when needed.
 */
export function AvailabilityBadge({
    label = "Available for work",
}: AvailabilityBadgeProps) {
    return (
        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-xs font-bold text-black uppercase tracking-wide">
                {label}
            </span>
        </div>
    );
}
