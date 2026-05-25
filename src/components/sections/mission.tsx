import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/ui/reveal";
import { homeCopy } from "@/data/copy";

const TICKER_ITEMS = [
    "AI Creative Campaigns",
    "High Performance AI Video Creatives",
    "Static Ad Creatives",
    "High End Product Photoshoot",
    "Social Media Post and Carousel",
    "30 Languages",
    "12–24 Hour Delivery",
];

/** Mission block with CSS ticker (no Framer infinite loop). */
export function Mission() {
    const copy = homeCopy.mission;
    const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

    return (
        <Section id="about" className="py-24 md:py-32 overflow-hidden">
            <div className="relative mb-20 overflow-hidden marquee-mask">
                <div
                    className="marquee-track marquee-left gap-8 text-xs md:text-sm uppercase tracking-[0.3em] text-muted font-light"
                    style={{ animationDuration: "20s" }}
                >
                    {doubled.map((item, i) => (
                        <span
                            key={i}
                            className="inline-flex items-center gap-8 whitespace-nowrap"
                        >
                            {item}
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent opacity-50" />
                        </span>
                    ))}
                </div>
            </div>

            <div className="max-w-5xl">
                <Reveal as="span" className="eyebrow text-accent mb-8 block">
                    {copy.eyebrow}
                </Reveal>

                <Reveal as="h2" delay={1} className="text-display mb-10" style={{ fontSize: "clamp(1.75rem, 4vw, 3.5rem)" }}>
                    {copy.headline}
                </Reveal>

                <Reveal as="p" delay={2} className="text-body text-muted max-w-3xl">
                    {copy.body}
                </Reveal>
            </div>
        </Section>
    );
}
