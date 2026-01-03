import Philosophy from "@/components/Philosophy";
import ProblemSolution from "@/components/ProblemSolution";
import CampaignGallery from "@/components/CampaignGallery";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import { ArrowDown } from "lucide-react";

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-black">
            <Navbar />
            {/* Hero Section - Editorial Style */}
            <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop"
                        alt="Editorial Background"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background" />
                </div>

                {/* Main Content */}
                <div className="relative z-10 text-center px-4 max-w-7xl mx-auto mt-10">
                    <p className="text-xs md:text-sm tracking-[0.4em] uppercase mb-10 text-white/60 font-light">
                        Art in Focus
                    </p>

                    <div className="flex flex-col items-center leading-none mb-8">
                        <h1 className="text-[14vw] md:text-[12vw] font-sans font-black tracking-tighter text-white flex items-center gap-4">
                            Y
                            <span className="relative inline-block">
                                <span className="text-transparent" style={{
                                    WebkitTextStroke: '2px white'
                                }}>O</span>
                            </span>
                            UR STORY
                        </h1>
                        <h2 className="text-[10vw] md:text-[8vw] font-serif italic text-accent -mt-4 md:-mt-8">
                            Captured
                        </h2>
                    </div>

                    <p className="mt-12 text-base md:text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed tracking-wide">
                        Where <span className="text-white italic">creative storytelling</span> meets <span className="text-white font-medium">data-driven performance</span>.
                        <br className="hidden md:block" />
                        Your complete visual marketing partner.
                    </p>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce text-white/50">
                    <ArrowDown className="w-6 h-6" />
                </div>
            </section>


            <ProblemSolution />
            <Philosophy />
            <CampaignGallery />
            <Contact />
        </main>
    );
}
