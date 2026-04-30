import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CaseStudyCard } from "@/components/ui/case-study-card";
import { BookCallButton } from "@/components/ui/book-call-button";
import { caseStudies } from "@/data/case-studies";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
    title: "Case Studies",
    description: `Real results from real campaigns. See how ${siteConfig.name} drives growth for D2C brands through performance creative and end-to-end ad management.`,
};

/**
 * /case-studies listing page — mirrors frosted.co/case-studies.
 * Grid of all case study cards with a closing CTA.
 */
export default function CaseStudiesPage() {
    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-black">
            <Navbar />

            {/* Page hero */}
            <section className="pt-48 pb-20 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">
                        Success Stories
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05]">
                        See the <br />
                        <span className="italic text-white/40">impact for yourself.</span>
                    </h1>
                </div>
            </section>

            {/* Case study grid */}
            <section className="px-4 md:px-12 lg:px-20 pb-32">
                <div className="max-w-[1800px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
                        {caseStudies.map((cs) => (
                            <CaseStudyCard key={cs.id} caseStudy={cs} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Inline CTA */}
            <section className="px-4 md:px-12 lg:px-20 py-24 border-t border-white/10">
                <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">
                            Want results like these?
                        </h2>
                        <p className="text-muted text-base font-light">
                            Book a free 30-minute audit and we&apos;ll show you exactly what we&apos;d do for your brand.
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
