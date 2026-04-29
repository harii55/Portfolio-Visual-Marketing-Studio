import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { CampaignGallery } from "@/components/sections/campaign-gallery";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { ProblemSolution } from "@/components/sections/problem-solution";

/**
 * Landing page composition.
 *
 * Adding/removing/reordering sections happens here and only here. Each
 * section is self-contained and pulls its own data, so this stays a
 * pure declarative outline of the page.
 */
export default function HomePage() {
    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-black">
            <Navbar />
            <Hero />
            <ProblemSolution />
            <Philosophy />
            <CampaignGallery />
            <Contact />
            <Footer />
        </main>
    );
}
