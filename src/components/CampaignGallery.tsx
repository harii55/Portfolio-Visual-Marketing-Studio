"use client";

import React from "react";
import { motion } from "framer-motion";

const campaigns = [
    {
        id: "01",
        name: "Ethereal Beauty",
        brand: "Skincare Launch",
        challenge: "New skincare brand entering saturated market.",
        approach: "Minimalist visual system emphasizing ingredient transparency.",
        output: "15 image variations + 6 video ads",
        platform: "Instagram/Meta carousel ads → TikTok native content",
        result: "3.2x ROAS, 2,500+ qualified leads in 30 days",
        images: [
            "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556228552-523de5029056?q=80&w=800&auto=format&fit=crop",
        ],
    },
    {
        id: "02",
        name: "Urban Threads",
        brand: "Streetwear Collection",
        challenge: "D2C apparel brand struggling with creative fatigue.",
        approach: "Raw, documentary-style visuals with street casting.",
        output: "25 static creatives + 12 UGC-style videos",
        platform: "Meta dynamic ads → Pinterest shopping",
        result: "47% increase in CTR, 2.1x improvement in CAC",
        images: [
            "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
        ],
    },
    {
        id: "03",
        name: "Daily Ritual",
        brand: "Wellness Supplements",
        challenge: "Communicating product efficacy in a skeptical market.",
        approach: "Lifestyle-driven content showing real routines.",
        output: "20 lifestyle images + 8 testimonial videos",
        platform: "Meta → TikTok → Email sequences",
        result: "62% lift in conversion rate, 4.1x ROAS",
        images: [
            "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
        ],
    },
];

export default function CampaignGallery() {
    return (
        <section className="py-32 px-4 md:px-12 lg:px-20 bg-background">
            <div className="max-w-[1800px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24 text-center md:text-left"
                >
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">
                        Selected Work
                    </span>
                    <h2 className="text-5xl md:text-7xl font-serif text-white">
                        Campaign Stories
                    </h2>
                </motion.div>

                <div className="space-y-40">
                    {campaigns.map((campaign, index) => (
                        <motion.div
                            key={campaign.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Images Column (Span 7) */}
                            <div className={`lg:col-span-7 grid grid-cols-2 gap-4 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                                {/* Main Image */}
                                <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-sm">
                                    <img
                                        src={campaign.images[0]}
                                        alt={campaign.name}
                                        className="w-full h-full object-cover transition-all duration-700"
                                    />
                                </div>
                                {/* Secondary Images */}
                                <div className="aspect-[4/5] overflow-hidden rounded-sm">
                                    <img
                                        src={campaign.images[1]}
                                        alt={campaign.name}
                                        className="w-full h-full object-cover transition-all duration-700"
                                    />
                                </div>
                                <div className="aspect-[4/5] overflow-hidden rounded-sm">
                                    <img
                                        src={campaign.images[2]}
                                        alt={campaign.name}
                                        className="w-full h-full object-cover transition-all duration-700"
                                    />
                                </div>
                                {/* Fourth Image */}
                                <div className="col-span-2 aspect-[21/9] overflow-hidden rounded-sm">
                                    <img
                                        src={campaign.images[3]}
                                        alt={campaign.name}
                                        className="w-full h-full object-cover transition-all duration-700"
                                    />
                                </div>
                            </div>

                            {/* Story Column (Span 5) */}
                            <div className={`lg:col-span-5 space-y-10 lg:sticky lg:top-32 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                                <div className="flex items-baseline gap-6 border-b border-white/10 pb-8">
                                    <span className="text-6xl font-serif text-white/10">{campaign.id}</span>
                                    <div>
                                        <h3 className="text-4xl font-serif text-white mb-2">{campaign.name}</h3>
                                        <p className="text-accent text-sm uppercase tracking-widest">{campaign.brand}</p>
                                    </div>
                                </div>

                                <div className="space-y-8 text-muted text-lg font-light leading-relaxed">
                                    <div>
                                        <span className="text-xs uppercase tracking-widest text-white/40 block mb-2">Challenge</span>
                                        <p>{campaign.challenge}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs uppercase tracking-widest text-white/40 block mb-2">Approach</span>
                                        <p>{campaign.approach}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs uppercase tracking-widest text-white/40 block mb-2">Output</span>
                                        <p>{campaign.output}</p>
                                    </div>
                                </div>

                                <div className="pt-8">
                                    <span className="text-xs uppercase tracking-widest text-accent block mb-2">Result</span>
                                    <p className="text-3xl font-serif text-white italic">{campaign.result}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
