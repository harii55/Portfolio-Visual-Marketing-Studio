import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Mission } from "@/components/sections/mission";
import { CaseStudiesPreview } from "@/components/sections/case-studies-preview";
import { Expertise } from "@/components/sections/expertise";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustedBy } from "@/components/sections/trusted-by";
import { FAQ } from "@/components/sections/faq";
import { BigCTA } from "@/components/sections/big-cta";

/**
 * Landing page composition (Frosted-mirrored flow):
 *   Hero → Mission → Case Studies Preview → Expertise →
 *   Testimonials → Trusted By → FAQ → Big CTA → Footer
 *
 * Adding/removing/reordering sections happens here only. Each section
 * is self-contained and pulls its own data.
 */
export default function HomePage() {
    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-black">
            <Navbar />
            <Hero />
            <Mission />
            <CaseStudiesPreview />
            <Expertise />
            <Testimonials />
            <TrustedBy />
            <FAQ />
            <BigCTA />
            <Footer />
        </main>
    );
}
