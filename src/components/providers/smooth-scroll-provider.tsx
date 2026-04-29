"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

type SmoothScrollProviderProps = {
    children: React.ReactNode;
};

/**
 * Wraps the app in a Lenis-driven smooth scroll context.
 *
 * Lifecycle is fully owned here so consumers don't have to care about RAF
 * loops or cleanup. Mount once near the root of the tree.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
        });

        let frameId = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            frameId = requestAnimationFrame(raf);
        };
        frameId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(frameId);
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}
