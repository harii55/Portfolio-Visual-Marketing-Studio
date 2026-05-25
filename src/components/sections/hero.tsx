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
            className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-[120px] pb-24 md:pb-28"
        >
            <div
                aria-hidden
                className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none z-0"
                style={{
                    background:
                        "radial-gradient(circle, color-mix(in srgb, var(--accent) 10%, transparent) 0%, transparent 60%)",
                }}
            />

            <div className="relative z-10 flex flex-1 flex-col justify-center max-w-[920px] text-center px-6">
                <Reveal as="p" className="eyebrow mb-7 block">
                    <span className="fx-avail">{copy.availability}</span>
                </Reveal>

                <h1
                    className="text-display mb-7"
                    style={{
                        fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                        lineHeight: 1.02,
                        letterSpacing: "-0.012em",
                    }}
                >
                    {copy.headline}
                </h1>

                <Reveal
                    as="p"
                    delay={4}
                    className="text-body text-muted max-w-[580px] mx-auto mt-3 mb-9 text-[17px]"
                >
                    {copy.subcopy}
                </Reveal>

                <Reveal
                    delay={5}
                    className="flex flex-wrap items-center justify-center gap-4"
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

            <div className="absolute bottom-4 md:bottom-6 left-0 right-0 z-10">
                <HeroTicker />
            </div>
        </section>
    );
}
