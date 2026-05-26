import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/shared/section";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Chip } from "@/components/ui/chip";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { SectionHeading } from "@/components/ui/section-heading";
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

            <Section spacing="pageHero" className="pb-16">
                    <Link
                        href="/#expertise"
                        className="text-link"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        All services
                    </Link>

                    <div className="marketing-card mt-8 overflow-hidden rounded-[28px] bg-background sm:mt-10 sm:rounded-[32px]">
                        {sample?.previewImage ? (
                            <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] md:h-[68vh]">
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
                                aspectClass="min-h-[320px] sm:min-h-[420px] md:h-[68vh]"
                                className="w-full rounded-none"
                            />
                        )}

                        <div className="border-t border-border-subtle bg-background p-5 md:p-8">
                            {(service.badges ?? []).length > 0 && (
                                <div className="mb-8 flex flex-wrap gap-2">
                                    {(service.badges ?? []).map((badge) => (
                                        <Chip key={badge} active>
                                            {badge}
                                        </Chip>
                                    ))}
                                </div>
                            )}
                            <span className="micro-label mb-4 block text-accent">
                                Services
                            </span>
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                                <div>
                                    <h1 className="text-display max-w-5xl text-foreground [--display-size:clamp(2.5rem,10vw,6rem)]">
                                        {service.title}
                                    </h1>
                                    <p className="mt-5 max-w-2xl font-serif text-lg italic leading-relaxed text-muted sm:text-xl md:text-2xl">
                                        {service.tagline}
                                    </p>
                                </div>
                                <Link
                                    href={`/work?service=${filterParam}`}
                                    className="chip chip--active w-fit px-6 py-3 transition-transform hover:-translate-y-0.5"
                                >
                                    See work
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
            </Section>

            <Section spacing="compact" className="pt-0">
                    <div className="grid grid-cols-1 gap-10 border-y border-border-subtle py-12 lg:grid-cols-[0.85fr_1.15fr]">
                        <p className="max-w-2xl text-lg font-light leading-relaxed text-muted">
                            {service.description}
                        </p>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {deliverables.map((item) => (
                                <div
                                    key={item.title}
                                    className="marketing-card rounded-3xl p-6"
                                >
                                    <span className="micro-label mb-4 block text-accent">
                                        {item.kicker}
                                    </span>
                                    <h2 className="font-serif text-2xl text-foreground">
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
                                    <SectionHeading eyebrow="Related work" size="md">
                                        Built for {serviceCategoryLabels[service.category]}.
                                    </SectionHeading>
                                </div>
                                <Link
                                    href={`/work?service=${filterParam}`}
                                    className="text-link"
                                >
                                    View all
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
            </Section>

            <Section spacing="cta" className="border-t border-border-subtle">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="mb-2 font-serif text-3xl text-foreground md:text-4xl">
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
            </Section>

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
