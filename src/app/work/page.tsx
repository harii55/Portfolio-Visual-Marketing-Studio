import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WorkGrid } from "@/components/work/work-grid";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
    title: "Work",
    description: `Portfolio of creative ad campaigns by ${siteConfig.name}. Filter by service and industry.`,
};

type WorkPageProps = {
    searchParams: Promise<{ service?: string }>;
};

export default async function WorkPage({ searchParams }: WorkPageProps) {
    const { service: initialService } = await searchParams;

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-black">
            <Navbar />

            <section className="pt-40 pb-12 px-4 md:px-12 lg:px-20">
                <div className="max-w-[1800px] mx-auto">
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">
                        Portfolio
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05]">
                        Bringing visions <br />
                        <span className="italic text-white/40">to life.</span>
                    </h1>
                    <p className="mt-8 text-muted text-lg font-light max-w-xl">
                        Image-led case studies with the numbers up front. Filter by
                        service or industry.
                    </p>
                </div>
            </section>

            <section className="px-4 md:px-12 lg:px-20 pb-32">
                <div className="max-w-[1800px] mx-auto">
                    <WorkGrid initialService={initialService} />
                </div>
            </section>

            <Footer />
        </main>
    );
}
