import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { CreativeCatalogShowcase } from "@/components/sections/creative-catalog-showcase";
import { MajorServices } from "@/components/sections/major-services";
import { Mission } from "@/components/sections/mission";
import { WorkPreview } from "@/components/sections/work-preview";
import { ViralSocialProof } from "@/components/sections/viral-social-proof";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";

/**
 * Landing page — PDF reference flow:
 * Hero → Visual Catalog → Mission → Work Preview → Major Services →
 * Viral Social Proof → Testimonials → FAQ → Footer
 */
export default function HomePage() {
    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-black">
            <Navbar />
            <Hero />
            <CreativeCatalogShowcase />
            <Mission />
            <WorkPreview />
            <MajorServices />
            <ViralSocialProof />
            <Testimonials />
            <FAQ />
            <Footer />
        </main>
    );
}
