import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Reveal } from "@/components/ui/reveal";
import { HeroTicker } from "@/components/sections/hero-ticker";
import { homeCopy } from "@/data/copy";

/** Itereel kit hero — kinetic split-text wired by MarketingFX. */
export function Hero() {
    const copy = homeCopy.hero;

    return (
        <section
            id="home"
            className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden pt-28 pb-32 sm:pt-[120px] md:pb-28"
        >
            <div
                aria-hidden
                className="absolute left-1/2 top-[32%] z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 pointer-events-none sm:h-[760px] sm:w-[760px] lg:h-[900px] lg:w-[900px]"
                style={{
                    background:
                        "radial-gradient(circle, color-mix(in srgb, var(--accent) 10%, transparent) 0%, transparent 60%)",
                }}
            />

            <div className="relative z-10 flex flex-1 flex-col justify-center max-w-[920px] text-center px-4 sm:px-6">
                <Reveal as="p" className="eyebrow mb-5 block sm:mb-7">
                    <span className="fx-avail">{copy.availability}</span>
                </Reveal>

                <h1
                    className="text-display mb-5 sm:mb-7"
                    style={{
                        fontSize: "clamp(2.35rem, 11vw, 5.5rem)",
                        lineHeight: 1.02,
                        letterSpacing: "-0.012em",
                    }}
                >
                    {copy.headline}
                </h1>

                <Reveal
                    as="p"
                    delay={4}
                    className="text-body text-muted mx-auto mt-2 mb-7 max-w-[580px] text-[15px] sm:mt-3 sm:mb-9 sm:text-[17px]"
                >
                    {copy.subcopy}
                </Reveal>

                <Reveal
                    delay={5}
                    className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
                >
                    <BookCallButton
                        label={copy.ctaPrimary}
                        variant="primary"
                    />
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 px-1 py-3.5 text-muted text-xs uppercase tracking-[0.18em] hover:text-foreground transition-colors"
                    >
                        <span className="border-b border-current pb-0.5">
                            {copy.ctaSecondary}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                </Reveal>

            </div>

            <div className="absolute bottom-4 left-0 right-0 z-10 md:bottom-6">
                <HeroTicker />
            </div>
        </section>
    );
}
