import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/ui/section-heading";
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

            <Section spacing="pageHero">
                <SectionHeading
                    eyebrow="Portfolio"
                    size="xl"
                    body="Image-led case studies with the numbers up front. Filter by service or industry."
                    bodyClassName="max-w-xl text-lg"
                >
                        Bringing visions <br />
                        <span className="italic text-muted">to life.</span>
                </SectionHeading>
            </Section>

            <Section spacing="compact" className="pt-0">
                <WorkGrid initialService={initialService} />
            </Section>

            <Footer />
        </main>
    );
}
