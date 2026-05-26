import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/shared/section";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Chip } from "@/components/ui/chip";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { WorkCard } from "@/components/ui/work-card";
import { workProjects, serviceCategoryLabels } from "@/data/work";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
    return workProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<Params>;
}): Promise<Metadata> {
    const { slug } = await params;
    const project = workProjects.find((p) => p.slug === slug);
    if (!project) return {};
    return {
        title: project.title,
        description: `${project.client} — ${project.result}`,
    };
}

export default async function WorkDetailPage({
    params,
}: {
    params: Promise<Params>;
}) {
    const { slug } = await params;
    const project = workProjects.find((p) => p.slug === slug);
    if (!project) notFound();

    const related = workProjects
        .filter((p) => p.slug !== slug && p.services.some((s) => project.services.includes(s)))
        .slice(0, 3);
    const gallery = project.gallery.filter((img): img is string => Boolean(img));

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <Section spacing="pageHero" className="pb-16">
                    <Link
                        href="/work"
                        className="text-link"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        All work
                    </Link>

                    <div className="marketing-card mt-8 overflow-hidden rounded-[28px] bg-background sm:mt-10 sm:rounded-[32px]">
                        {project.coverImage ? (
                            <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] md:h-[72vh]">
                                <Image
                                    src={project.coverImage}
                                    alt={`${project.title} cover`}
                                    fill
                                    priority
                                    sizes="100vw"
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <ImagePlaceholder
                                label={`Cover — ${project.title}`}
                                aspectClass="min-h-[320px] sm:min-h-[420px] md:h-[72vh]"
                                className="w-full rounded-none"
                            />
                        )}

                        <div className="border-t border-border-subtle bg-background p-5 md:p-8">
                            <div className="mb-8 flex flex-wrap gap-2">
                                {project.services.map((s) => (
                                    <Chip key={s} active>
                                        {serviceCategoryLabels[s]}
                                    </Chip>
                                ))}
                                <Chip subtle>
                                    {project.industry}
                                </Chip>
                            </div>
                            <span className="micro-label mb-4 block text-accent">
                                {project.client}
                            </span>
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                                <div>
                                    <h1 className="text-display max-w-4xl text-foreground [--display-size:clamp(2.5rem,10vw,6rem)]">
                                        {project.title}
                                    </h1>
                                    <p className="mt-5 max-w-xl text-body text-muted">
                                        {project.excerpt}
                                    </p>
                                </div>
                                <div className="marketing-card marketing-card--raised rounded-2xl p-5">
                                    <p className="micro-label">
                                        Result
                                    </p>
                                    <p className="mt-2 max-w-sm font-serif text-2xl italic leading-tight text-foreground md:text-3xl">
                                        {project.result}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
            </Section>

            <Section spacing="compact" className="pt-0">
                    <div className="grid grid-cols-1 gap-10 border-y border-border-subtle py-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
                        <div>
                            <span className="micro-label mb-4 block text-accent">
                                Results
                            </span>
                            <h2 className="text-display max-w-4xl text-foreground [--display-size:clamp(2.25rem,5vw,4.5rem)]">
                                {project.result}
                            </h2>
                            <p className="mt-5 max-w-xl text-muted">{project.platform}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {project.metrics.map((metric) => (
                                <div
                                    key={metric.label}
                                    className="marketing-card marketing-card--raised rounded-3xl p-6"
                                >
                                    <p className="font-serif text-3xl italic leading-none text-foreground sm:text-4xl md:text-5xl">
                                        {metric.value}
                                    </p>
                                    <p className="micro-label mt-3">
                                        {metric.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="my-16 grid grid-cols-1 gap-5 md:my-20 md:grid-cols-3">
                        {[
                            { label: "Challenge", value: project.challenge },
                            { label: "Why it worked", value: project.approach },
                            { label: "What we shipped", value: project.output },
                        ].map(({ label, value }) => (
                            <div
                                key={label}
                                className="marketing-card rounded-3xl p-6"
                            >
                                <span className="micro-label mb-4 block text-accent">
                                    {label}
                                </span>
                                <p className="text-body text-muted">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mb-10">
                        <h2 className="mb-2 font-serif text-3xl text-foreground md:text-4xl">
                            Campaign visuals.
                        </h2>
                        <p className="text-muted font-light">
                            A small look at the image system, hooks, and deliverables from this engagement.
                        </p>
                    </div>

                    <div className="mb-16 grid grid-cols-1 gap-4 md:mb-20 md:grid-cols-4">
                        {gallery.map((img, i) => (
                            <div
                                key={img}
                                className={`relative overflow-hidden rounded-3xl border border-border-subtle bg-surface ${
                                    i === 0
                                        ? "aspect-[4/5] sm:aspect-[4/3] md:col-span-4 md:aspect-[21/9]"
                                        : i === 3
                                          ? "aspect-[4/5] sm:aspect-[4/3] md:col-span-4 md:aspect-[21/8]"
                                          : "aspect-[4/5] sm:aspect-[4/3] md:col-span-2"
                                }`}
                            >
                                <Image
                                    src={img}
                                    alt={`${project.title} visual ${i + 1}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 hover:scale-105"
                                />
                            </div>
                        ))}
                    </div>
            </Section>

            {related.length > 0 && (
                <Section spacing="compact" className="border-t border-border-subtle">
                        <h2 className="mb-14 font-serif text-2xl text-foreground md:mb-16">More work</h2>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                            {related.map((p) => (
                                <WorkCard key={p.id} project={p} variant="case-study-preview" />
                            ))}
                        </div>
                </Section>
            )}

            <Section spacing="cta" className="border-t border-border-subtle">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="mb-2 font-serif text-3xl text-foreground md:text-4xl">
                            Want results like {project.title}?
                        </h2>
                        <p className="text-muted text-base font-light">
                            Get your high-converting ad creative — delivered in 12–24 hours.
                        </p>
                    </div>
                    <BookCallButton
                        label="Book a Call"
                        variant="primary"
                        className="flex-shrink-0"
                    />
                </div>
            </Section>

            <Footer />
        </main>
    );
}
