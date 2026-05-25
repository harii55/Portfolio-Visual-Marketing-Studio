"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/ui/reveal";
import { aiUgcCatalog, staticCatalog, videoCatalog } from "@/data/creative-catalog";
import { serviceSamples } from "@/data/service-samples";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

/**
 * Visual services grid: two feature cards up top, three compact cards below.
 */
export function MajorServices() {
    return (
        <Section id="expertise" className="py-24 md:py-32 overflow-hidden">
            <div className="relative">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                >
                    <div className="absolute left-1/2 top-12 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/[0.025] blur-[130px]" />
                    <div className="absolute bottom-0 right-0 h-[420px] w-[420px] translate-x-1/4 translate-y-1/4 rounded-full bg-foreground/[0.035] blur-[110px]" />
                </div>

                <div className="relative z-10">
                    <Reveal className="mb-12 max-w-3xl">
                        <span className="eyebrow text-accent mb-4 block">
                            Custom curated ads for you
                        </span>
                        <h2 className="text-display text-4xl md:text-6xl text-foreground mb-5">
                            Our services.
                        </h2>
                        <p className="text-body text-muted max-w-2xl">
                            Five focused ways to plan, produce, and ship creative built for
                            paid social.
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
                        {services.map((service, index) => (
                            <ServiceVisualGridCard
                                key={service.slug}
                                service={service}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}

function ServiceVisualGridCard({
    service,
    index,
}: {
    service: Service;
    index: number;
}) {
    return (
        <Reveal
            as="article"
            delay={index}
            className={cn(
                "group h-full min-h-[430px] overflow-hidden rounded-[28px]",
                "border border-foreground/[0.1] bg-surface/85 shadow-[0_18px_70px_rgba(0,0,0,0.28)] transition-all duration-300",
                "hover:-translate-y-1.5 hover:border-foreground/20 hover:bg-surface hover:shadow-[0_24px_90px_rgba(0,0,0,0.32)]",
                index < 2 ? "lg:col-span-3" : "lg:col-span-2",
            )}
        >
            <Link
                href={`/expertise/${service.slug}`}
                className="flex h-full flex-col"
            >
                <ServiceCollage
                    images={getServiceCollage(service.slug)}
                    title={service.title}
                />

                <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center justify-between gap-4">
                        <span className="font-mono text-sm text-accent">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-accent">
                            View service
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                    </div>

                    <h3 className="font-serif text-2xl leading-tight text-foreground transition-colors group-hover:text-accent">
                        {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                        {service.tagline}
                    </p>

                    {(service.badges ?? []).length > 0 && (
                        <div className="mt-auto flex flex-wrap gap-2 pt-6">
                            {(service.badges ?? []).map((badge) => (
                                <span
                                    key={badge}
                                    className="rounded-full border border-foreground/[0.12] bg-background/35 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-muted"
                                >
                                    {badge}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </Link>
        </Reveal>
    );
}

function ServiceCollage({ images, title }: { images: string[]; title: string }) {
    const [primary, secondary, tertiary] = images;

    return (
        <div className="relative h-52 overflow-hidden border-b border-foreground/[0.1] bg-background">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(255,77,61,0.1),transparent_56%)]" />
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-foreground/18 to-transparent" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.045),transparent_36%,rgba(255,77,61,0.025))]" />

            {primary && (
                <div className="absolute left-[8%] top-8 h-32 w-[56%] -rotate-6 overflow-hidden rounded-2xl border border-foreground/20 shadow-2xl shadow-black/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-3">
                    <Image
                        src={primary}
                        alt={`${title} visual 1`}
                        fill
                        sizes="(min-width: 1024px) 28vw, 80vw"
                        className="object-cover"
                    />
                </div>
            )}

            {secondary && (
                <div className="absolute right-[18%] top-5 h-40 w-[24%] rotate-6 overflow-hidden rounded-2xl border border-foreground/20 shadow-2xl shadow-black/60 transition-transform duration-300 group-hover:translate-y-1 group-hover:rotate-3">
                    <Image
                        src={secondary}
                        alt={`${title} visual 2`}
                        fill
                        sizes="(min-width: 1024px) 12vw, 34vw"
                        className="object-cover"
                    />
                </div>
            )}

            {tertiary && (
                <div className="absolute right-[6%] top-12 h-32 w-[24%] -rotate-3 overflow-hidden rounded-2xl border border-foreground/15 shadow-2xl shadow-black/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-6">
                    <Image
                        src={tertiary}
                        alt={`${title} visual 3`}
                        fill
                        sizes="(min-width: 1024px) 12vw, 34vw"
                        className="object-cover"
                    />
                </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
        </div>
    );
}

function getServiceCollage(slug: string): string[] {
    const sample = serviceSamples.find((s) => s.serviceSlug === slug)?.previewImage;
    const imageSets: Record<string, Array<string | null | undefined>> = {
        "ai-ugc-performance-creatives": [
            sample,
            aiUgcCatalog[0]?.imageUrl,
            staticCatalog[0]?.imageUrl,
        ],
        "ai-creative-product-video": [
            sample,
            videoCatalog[0]?.imageUrl,
            videoCatalog[3]?.imageUrl,
        ],
        "static-ad-creatives": [
            sample,
            staticCatalog[3]?.imageUrl,
            staticCatalog[5]?.imageUrl,
        ],
        "high-end-product-photoshoot": [
            sample,
            staticCatalog[6]?.imageUrl,
            videoCatalog[4]?.imageUrl,
        ],
        "social-media-posts": [
            sample,
            aiUgcCatalog[4]?.imageUrl,
            staticCatalog[8]?.imageUrl,
        ],
    };

    return (imageSets[slug] ?? []).filter((image): image is string => Boolean(image));
}
