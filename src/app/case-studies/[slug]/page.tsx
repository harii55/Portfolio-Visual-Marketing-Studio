import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookCallButton } from "@/components/ui/book-call-button";
import { MetricPill } from "@/components/ui/metric-pill";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { caseStudies } from "@/data/case-studies";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
    return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<Params>;
}): Promise<Metadata> {
    const { slug } = await params;
    const cs = caseStudies.find((c) => c.slug === slug);
    if (!cs) return {};
    return {
        title: cs.name,
        description: `${cs.brand} — ${cs.result}`,
    };
}

/**
 * Individual case study page stub.
 * Full content will be added when real assets and copy are ready.
 * All slug routes are pre-generated so no links ever 404.
 */
export default async function CaseStudyPage({
    params,
}: {
    params: Promise<Params>;
}) {
    const { slug } = await params;
    const cs = caseStudies.find((c) => c.slug === slug);
    if (!cs) notFound();

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            {/* Back */}
            <div className="pt-36 pb-0 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <Link
                        href="/case-studies"
                        className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        All case studies
                    </Link>
                </div>
            </div>

            {/* Header */}
            <section className="py-16 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                        {cs.brand}
                    </span>
                    <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-10">
                        {cs.name}
                    </h1>

                    {/* Metrics */}
                    <div className="flex gap-16 mb-16">
                        <MetricPill value={cs.metrics[0].value} label={cs.metrics[0].label} size="large" />
                        <div className="w-px bg-white/10" />
                        <MetricPill value={cs.metrics[1].value} label={cs.metrics[1].label} size="large" />
                    </div>

                    {/* Cover placeholder */}
                    <ImagePlaceholder
                        label={`Campaign cover — ${cs.name}`}
                        aspectClass="aspect-[21/9]"
                        className="w-full mb-16"
                    />

                    {/* Case details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                        {[
                            { label: "Challenge", value: cs.challenge },
                            { label: "Approach", value: cs.approach },
                            { label: "Output", value: cs.output },
                        ].map(({ label, value }) => (
                            <div key={label}>
                                <span className="text-xs uppercase tracking-widest text-white/30 block mb-3">
                                    {label}
                                </span>
                                <p className="text-muted text-base font-light leading-relaxed">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Image grid placeholders */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
                        {cs.images.map((_, i) => (
                            <ImagePlaceholder
                                key={i}
                                label={`Campaign visual ${i + 1}`}
                                aspectClass={i === 0 ? "aspect-[16/9] md:col-span-2" : "aspect-[4/3]"}
                            />
                        ))}
                    </div>

                    {/* Result */}
                    <div className="border-t border-white/10 pt-12 mb-20">
                        <span className="text-xs uppercase tracking-widest text-accent block mb-4">
                            Result
                        </span>
                        <p className="text-4xl md:text-6xl font-serif italic text-white">
                            {cs.result}
                        </p>
                    </div>

                    {/* Coming soon notice */}
                    <div className="bg-white/[0.03] border border-white/10 border-dashed rounded-2xl p-10 text-center">
                        <p className="text-white/40 text-sm uppercase tracking-widest mb-2">
                            Full case study
                        </p>
                        <p className="text-white/20 text-base font-light">
                            In-depth breakdown, creative samples, and campaign visuals coming soon.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-4 md:px-12 lg:px-20 py-24 border-t border-white/10">
                <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">
                            Want results like {cs.name}?
                        </h2>
                        <p className="text-muted text-base font-light">
                            Book a free audit and we&apos;ll show you what we&apos;d do for your brand.
                        </p>
                    </div>
                    <BookCallButton
                        label="Get Your Free Audit"
                        variant="primary"
                        className="flex-shrink-0"
                    />
                </div>
            </section>

            <Footer />
        </main>
    );
}
