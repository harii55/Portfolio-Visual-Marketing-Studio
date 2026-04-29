/**
 * Reusable Framer Motion animation primitives.
 *
 * Keep section components free of inline `initial/animate/transition` props
 * by composing these instead. Adjusting global motion timing then becomes
 * a one-file change.
 */

import type { Variants, Transition } from "framer-motion";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const defaultTransition: Transition = {
    duration: 0.8,
    ease: EASE_OUT_EXPO,
};

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: defaultTransition },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: defaultTransition },
};

export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: defaultTransition },
};

/** Staggered container for revealing child variants in sequence. */
export const staggerContainer = (stagger = 0.12, delay = 0): Variants => ({
    hidden: {},
    visible: {
        transition: { staggerChildren: stagger, delayChildren: delay },
    },
});

/** Default `whileInView` viewport — animates once, slightly before scroll. */
export const defaultViewport = { once: true, amount: 0.2 } as const;
