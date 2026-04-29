"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { campaigns } from "@/data/campaigns";
import { defaultViewport, fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { Campaign } from "@/types";

/**
 * Selected work gallery. Lays each campaign out as an image collage on
 * one side and a sticky case-study column on the other; alternates sides
 * every other entry.
 */
export function CampaignGallery() {
    return (
        <Section id="work">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeUp}
                className="mb-24"
            >
                <SectionHeading eyebrow="Selected Work">
                    Campaign Stories
                </SectionHeading>
            </motion.div>

            <div className="space-y-40">
                {campaigns.map((campaign, index) => (
                    <CampaignEntry
                        key={campaign.id}
                        campaign={campaign}
                        reversed={index % 2 === 1}
                    />
                ))}
            </div>
        </Section>
    );
}

type CampaignEntryProps = {
    campaign: Campaign;
    reversed: boolean;
};

function CampaignEntry({ campaign, reversed }: CampaignEntryProps) {
    const [primary, secondaryA, secondaryB, banner] = campaign.images;

    return (
        <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start"
        >
            <div
                className={cn(
                    "lg:col-span-7 grid grid-cols-2 gap-4",
                    reversed && "lg:order-2",
                )}
            >
                <ImageTile
                    src={primary}
                    alt={`${campaign.name} — primary visual`}
                    className="col-span-2 aspect-[16/9]"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <ImageTile
                    src={secondaryA}
                    alt={`${campaign.name} — supporting visual A`}
                    className="aspect-[4/5]"
                    sizes="(max-width: 1024px) 50vw, 30vw"
                />
                <ImageTile
                    src={secondaryB}
                    alt={`${campaign.name} — supporting visual B`}
                    className="aspect-[4/5]"
                    sizes="(max-width: 1024px) 50vw, 30vw"
                />
                <ImageTile
                    src={banner}
                    alt={`${campaign.name} — wide banner`}
                    className="col-span-2 aspect-[21/9]"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                />
            </div>

            <div
                className={cn(
                    "lg:col-span-5 space-y-10 lg:sticky lg:top-32",
                    reversed && "lg:order-1",
                )}
            >
                <header className="flex items-baseline gap-6 border-b border-white/10 pb-8">
                    <span className="text-6xl font-serif text-white/10">
                        {campaign.id}
                    </span>
                    <div>
                        <h3 className="text-4xl font-serif text-white mb-2">
                            {campaign.name}
                        </h3>
                        <p className="text-accent text-sm uppercase tracking-widest">
                            {campaign.brand}
                        </p>
                    </div>
                </header>

                <dl className="space-y-8 text-muted text-lg font-light leading-relaxed">
                    <CaseStudyDetail label="Challenge" value={campaign.challenge} />
                    <CaseStudyDetail label="Approach" value={campaign.approach} />
                    <CaseStudyDetail label="Output" value={campaign.output} />
                </dl>

                <div className="pt-8">
                    <span className="text-xs uppercase tracking-widest text-accent block mb-2">
                        Result
                    </span>
                    <p className="text-3xl font-serif text-white italic">
                        {campaign.result}
                    </p>
                </div>
            </div>
        </motion.article>
    );
}

function CaseStudyDetail({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <dt className="text-xs uppercase tracking-widest text-white/40 block mb-2">
                {label}
            </dt>
            <dd>{value}</dd>
        </div>
    );
}

type ImageTileProps = {
    src: string;
    alt: string;
    className?: string;
    sizes: string;
};

function ImageTile({ src, alt, className, sizes }: ImageTileProps) {
    return (
        <div className={cn("relative overflow-hidden rounded-sm", className)}>
            <Image
                src={src}
                alt={alt}
                fill
                sizes={sizes}
                className="object-cover transition-all duration-700 hover:scale-105"
            />
        </div>
    );
}
