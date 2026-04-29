import { ArrowDown } from "lucide-react";

/**
 * Bouncing arrow shown at the bottom of the hero. Decorative, hidden
 * from assistive tech to avoid noisy announcements.
 */
export function ScrollIndicator() {
    return (
        <div
            aria-hidden
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce text-white/50"
        >
            <ArrowDown className="w-6 h-6" />
        </div>
    );
}
