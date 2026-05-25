import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookCallButton } from "@/components/ui/book-call-button";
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

            <section className="pt-36 pb-16 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        All work
                    </Link>

                    <div className="mt-10 overflow-hidden rounded-[32px] border border-border-subtle bg-background">
                        {project.coverImage ? (
                            <div className="relative min-h-[520px] overflow-hidden md:h-[72vh]">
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
                                aspectClass="min-h-[520px] md:h-[72vh]"
                                className="w-full rounded-none"
                            />
                        )}

                        <div className="border-t border-accent/20 bg-background p-5 md:p-8">
                            <div className="mb-8 flex flex-wrap gap-2">
                                {project.services.map((s) => (
                                    <span
                                        key={s}
                                        className="rounded-full border border-accent/30 px-3 py-1.5 text-[10px] uppercase tracking-widest text-accent"
                                    >
                                        {serviceCategoryLabels[s]}
                                    </span>
                                ))}
                                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/60">
                                    {project.industry}
                                </span>
                            </div>
                            <span className="mb-4 block text-xs uppercase tracking-[0.3em] text-accent">
                                {project.client}
                            </span>
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                                <div>
                                    <h1 className="max-w-4xl font-serif text-5xl leading-[1.02] text-white md:text-7xl">
                                        {project.title}
                                    </h1>
                                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                                        {project.excerpt}
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-surface/55 p-5">
                                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                                        Result
                                    </p>
                                    <p className="mt-2 max-w-sm font-serif text-2xl italic leading-tight text-white md:text-3xl">
                                        {project.result}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-4 md:px-12 lg:px-20 pb-20">
                <div className="max-w-[1800px] mx-auto">
                    <div className="grid grid-cols-1 gap-10 border-y border-white/10 py-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
                        <div>
                            <span className="mb-4 block text-xs uppercase tracking-[0.3em] text-accent">
                                Results
                            </span>
                            <h2 className="max-w-4xl font-serif text-4xl italic leading-tight text-white md:text-6xl">
                                {project.result}
                            </h2>
                            <p className="mt-5 max-w-xl text-muted">{project.platform}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {project.metrics.map((metric) => (
                                <div
                                    key={metric.label}
                                    className="rounded-3xl border border-border-subtle bg-surface/55 p-6"
                                >
                                    <p className="font-serif text-4xl italic leading-none text-foreground md:text-5xl">
                                        {metric.value}
                                    </p>
                                    <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted">
                                        {metric.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-20">
                        {[
                            { label: "Challenge", value: project.challenge },
                            { label: "Why it worked", value: project.approach },
                            { label: "What we shipped", value: project.output },
                        ].map(({ label, value }) => (
                            <div
                                key={label}
                                className="rounded-3xl border border-border-subtle bg-surface/40 p-6"
                            >
                                <span className="text-xs uppercase tracking-widest text-accent block mb-4">
                                    {label}
                                </span>
                                <p className="text-muted text-base font-light leading-relaxed">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mb-10">
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">
                            Campaign visuals.
                        </h2>
                        <p className="text-muted font-light">
                            A small look at the image system, hooks, and deliverables from this engagement.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-20">
                        {gallery.map((img, i) => (
                            <div
                                key={img}
                                className={`relative overflow-hidden rounded-3xl border border-border-subtle bg-surface ${
                                    i === 0
                                        ? "md:col-span-4 aspect-[21/9]"
                                        : i === 3
                                          ? "md:col-span-4 aspect-[21/8]"
                                          : "md:col-span-2 aspect-[4/3]"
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
                </div>
            </section>

            {related.length > 0 && (
                <section className="px-4 md:px-12 lg:px-20 py-20 border-t border-white/10">
                    <div className="max-w-[1800px] mx-auto">
                        <h2 className="text-2xl font-serif text-white mb-10">More work</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {related.map((p) => (
                                <WorkCard key={p.id} project={p} variant="case-study-preview" />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="px-4 md:px-12 lg:px-20 py-24 border-t border-white/10">
                <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">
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
            </section>

            <Footer />
        </main>
    );
}
