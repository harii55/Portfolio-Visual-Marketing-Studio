import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookCallButton } from "@/components/ui/book-call-button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { services } from "@/data/services";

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

/**
 * Individual expertise/service page stub.
 * Full content is added when ready — all slugs resolve now so no 404s.
 */
export default async function ExpertisePage({
    params,
}: {
    params: Promise<Params>;
}) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    if (!service) notFound();

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            {/* Back */}
            <div className="pt-36 pb-0 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <Link
                        href="/#expertise"
                        className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        All services
                    </Link>
                </div>
            </div>

            {/* Header */}
            <section className="py-16 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                        Expertise
                    </span>
                    <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
                        {service.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-muted font-light italic mb-16 max-w-3xl">
                        {service.tagline}
                    </p>

                    {/* Cover image placeholder */}
                    <ImagePlaceholder
                        label={`Cover — ${service.title}`}
                        aspectClass="aspect-[21/9]"
                        className="w-full mb-16"
                    />

                    {/* Description */}
                    <p className="text-lg text-muted font-light leading-relaxed max-w-3xl mb-16">
                        {service.description}
                    </p>

                    {/* Content placeholder blocks */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
                        {[1, 2, 3, 4].map((i) => (
                            <ImagePlaceholder
                                key={i}
                                label={`Service visual ${i}`}
                                aspectClass="aspect-video"
                            />
                        ))}
                    </div>

                    {/* Coming soon */}
                    <div className="bg-white/[0.03] border border-white/10 border-dashed rounded-2xl p-10 text-center">
                        <p className="text-white/40 text-sm uppercase tracking-widest mb-2">
                            Full page
                        </p>
                        <p className="text-white/20 text-base font-light">
                            Detailed breakdown, process, and examples coming soon.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-4 md:px-12 lg:px-20 py-24 border-t border-white/10">
                <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">
                            Interested in {service.title}?
                        </h2>
                        <p className="text-muted text-base font-light">
                            Book a free 30-minute call and let&apos;s talk through your goals.
                        </p>
                    </div>
                    <BookCallButton
                        label="Book a Discovery Call"
                        variant="primary"
                        className="flex-shrink-0"
                    />
                </div>
            </section>

            <Footer />
        </main>
    );
}
