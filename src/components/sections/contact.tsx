"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { AnimatedLink } from "@/components/ui/animated-link";
import { siteConfig } from "@/config/site";
import { defaultViewport, fadeUp } from "@/lib/animations";

/**
 * Closing call-to-action. Surfaces two primary intents:
 *  1. Async — drop us an email.
 *  2. Sync — book a Calendly discovery call (URL configured in `siteConfig`).
 *
 * The footer is intentionally _not_ part of this section anymore — it
 * lives in `@/components/layout/footer` so it can be reused on other pages.
 */
export function Contact() {
    return (
        <Section id="contact" className="min-h-[80vh] flex items-center">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeUp}
            >
                <span className="text-accent text-xs tracking-[0.3em] uppercase mb-12 block">
                    Start a Project
                </span>

                <h2 className="text-[8vw] md:text-[6vw] leading-[1] font-serif text-white mb-16">
                    Let&apos;s create <br />
                    <span className="italic text-white/40">
                        something unforgettable.
                    </span>
                </h2>

                <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                    <AnimatedLink href={`mailto:${siteConfig.contactEmail}`}>
                        {siteConfig.contactEmail}
                    </AnimatedLink>

                    <AnimatedLink href={siteConfig.calendlyUrl} external>
                        Book a Discovery Call
                    </AnimatedLink>
                </div>
            </motion.div>
        </Section>
    );
}
