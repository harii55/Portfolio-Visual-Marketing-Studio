"use client";

import { useEffect, useState } from "react";

/**
 * Returns whether the page has been scrolled past `threshold` pixels.
 *
 * Used by sticky chrome (e.g. the navbar) to decide when to swap from a
 * transparent to a solid background. Listener is passive and cleaned up
 * on unmount.
 */
export function useScrolledPast(threshold = 50): boolean {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > threshold);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [threshold]);

    return scrolled;
}
