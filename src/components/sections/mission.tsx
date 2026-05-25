import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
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
        <Section id="about" spacing="compact" className="overflow-hidden">
            <div className="relative mb-16 overflow-hidden marquee-mask md:mb-20">
                <div
                    className="marquee-track marquee-left micro-label gap-8"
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

            <Reveal className="max-w-5xl">
                <SectionHeading
                    eyebrow={copy.eyebrow}
                    size="md"
                    body={copy.body}
                    headingClassName="[--display-size:clamp(1.75rem,4vw,3.5rem)]"
                    bodyClassName="max-w-3xl"
                >
                    {copy.headline}
                </SectionHeading>
            </Reveal>
        </Section>
    );
}
