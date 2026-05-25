import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/shared/section";
import { SectionMark } from "@/components/ui/section-mark";
import { homeCopy } from "@/data/copy";

/** Studio manifesto bridge before the major services block. */
export function IntroCopy() {
    return (
        <Section className="relative overflow-hidden py-14 md:py-20">
            <div
                aria-hidden
                className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/4 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_10%,transparent)_0%,color-mix(in_srgb,var(--accent)_5%,transparent)_35%,transparent_68%)] blur-2xl"
            />

            <Reveal className="relative z-10 max-w-4xl">
                <SectionMark number="00" label="Studio Manifesto" />

                <div className="mt-6 border-l-2 border-accent pl-6 md:pl-8">
                    <h2
                        className="font-serif text-foreground leading-[1.05] tracking-[-0.04em]"
                        style={{
                            fontSize: "clamp(1.85rem, 3.8vw, 3.25rem)",
                        }}
                    >
                        {homeCopy.intro.leadPrefix}{" "}
                        <span className="italic text-accent">
                            {homeCopy.intro.leadEmphasis}
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-base text-muted font-light leading-relaxed">
                        {homeCopy.intro.support}
                    </p>
                </div>
            </Reveal>
        </Section>
    );
}
