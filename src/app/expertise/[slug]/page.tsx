import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookCallButton } from "@/components/ui/book-call-button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { WorkCard } from "@/components/ui/work-card";
import { services } from "@/data/services";
import { serviceSamples } from "@/data/service-samples";
import { serviceCategoryLabels, workProjects } from "@/data/work";
import type { Service } from "@/types";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
    return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<Params>;
}): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    if (!service) return {};
    return {
        title: service.title,
        description: service.tagline,
    };
}

export default async function ExpertisePage({
    params,
}: {
    params: Promise<Params>;
}) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    if (!service) notFound();

    const sample = serviceSamples.find((s) => s.serviceSlug === slug);
    const filterParam = service.category;
    const relatedWork = workProjects
        .filter((project) => project.services.includes(service.category))
        .slice(0, 3);
    const deliverables = getServiceDeliverables(service);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <section className="pt-36 pb-16 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <Link
                        href="/#expertise"
                        className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        All services
                    </Link>

                    <div className="mt-10 overflow-hidden rounded-[32px] border border-border-subtle bg-background">
                        {sample?.previewImage ? (
                            <div className="relative min-h-[520px] overflow-hidden md:h-[68vh]">
                                <Image
                                    src={sample.previewImage}
                                    alt={`${service.title} sample`}
                                    fill
                                    priority
                                    sizes="100vw"
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <ImagePlaceholder
                                label={`Cover — ${service.title}`}
                                aspectClass="min-h-[520px] md:h-[68vh]"
                                className="w-full rounded-none"
                            />
                        )}

                        <div className="border-t border-accent/20 bg-background p-5 md:p-8">
                            {(service.badges ?? []).length > 0 && (
                                <div className="mb-8 flex flex-wrap gap-2">
                                    {(service.badges ?? []).map((badge) => (
                                        <span
                                            key={badge}
                                            className="rounded-full border border-accent/30 px-3 py-1.5 text-[10px] uppercase tracking-widest text-accent"
                                        >
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            )}
                            <span className="mb-4 block text-xs uppercase tracking-[0.3em] text-accent">
                                Expertise
                            </span>
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                                <div>
                                    <h1 className="max-w-5xl font-serif text-5xl leading-[1.02] text-white md:text-7xl">
                                        {service.title}
                                    </h1>
                                    <p className="mt-5 max-w-2xl text-lg italic leading-relaxed text-white/70 md:text-2xl">
                                        {service.tagline}
                                    </p>
                                </div>
                                <Link
                                    href={`/work?service=${filterParam}`}
                                    className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-foreground px-6 py-3 text-xs uppercase tracking-[0.18em] text-background transition-transform hover:-translate-y-0.5"
                                >
                                    See work
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-4 md:px-12 lg:px-20 pb-20">
                <div className="max-w-[1800px] mx-auto">
                    <div className="grid grid-cols-1 gap-10 border-y border-white/10 py-12 lg:grid-cols-[0.85fr_1.15fr]">
                        <p className="max-w-2xl text-lg font-light leading-relaxed text-muted">
                            {service.description}
                        </p>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {deliverables.map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-3xl border border-border-subtle bg-surface/45 p-6"
                                >
                                    <span className="mb-4 block text-xs uppercase tracking-widest text-accent">
                                        {item.kicker}
                                    </span>
                                    <h2 className="font-serif text-2xl text-white">
                                        {item.title}
                                    </h2>
                                    <p className="mt-3 text-sm leading-relaxed text-muted">
                                        {item.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {relatedWork.length > 0 && (
                        <div className="pt-20">
                            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <span className="mb-4 block text-xs uppercase tracking-[0.3em] text-accent">
                                        Related work
                                    </span>
                                    <h2 className="font-serif text-4xl text-white md:text-5xl">
                                        Built for {serviceCategoryLabels[service.category]}.
                                    </h2>
                                </div>
                                <Link
                                    href={`/work?service=${filterParam}`}
                                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-white"
                                >
                                    View all
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                {relatedWork.map((project) => (
                                    <WorkCard
                                        key={project.id}
                                        project={project}
                                        variant="case-study-preview"
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section className="px-4 md:px-12 lg:px-20 py-24 border-t border-white/10">
                <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">
                            Ready to order {service.title}?
                        </h2>
                        <p className="text-muted text-base font-light">
                            Get your high-converting ad creative — 12–24 hour delivery.
                        </p>
                    </div>
                    <BookCallButton
                        label="Order Now"
                        variant="primary"
                        className="flex-shrink-0"
                    />
                </div>
            </section>

            <Footer />
        </main>
    );
}

function getServiceDeliverables(service: Service) {
    const badges = service.badges ?? [];

    return [
        {
            kicker: badges[0] ?? "Strategy",
            title: "Angles that make the offer clear",
            body: "Hooks, message hierarchy, and creative directions shaped for cold traffic.",
        },
        {
            kicker: badges[1] ?? "Production",
            title: "Assets ready for paid social",
            body: "Image and video formats built for Meta, TikTok, reels, stories, and retargeting.",
        },
        {
            kicker: badges[2] ?? "Testing",
            title: "A launchable test set",
            body: "Multiple variations so the next winning concept can be found faster.",
        },
    ];
}
