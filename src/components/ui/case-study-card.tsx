"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MetricPill } from "@/components/ui/metric-pill";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import type { CaseStudy } from "@/types";

type CaseStudyCardProps = {
    caseStudy: CaseStudy;
};

/**
 * Card used on the homepage preview and the /case-studies listing page.
 * Mirrors the frosted.co case-study card: cover image, two metric strips,
 * and a "View case study" CTA that navigates to /case-studies/[slug].
 */
export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
    const { slug, name, brand, metrics, coverImage } = caseStudy;

    return (
        <motion.article
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="group flex flex-col bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors duration-300"
        >
            {/* Cover image / placeholder */}
            <div className="relative overflow-hidden">
                {coverImage ? (
                    <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                            src={coverImage}
                            alt={`${name} campaign cover`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                ) : (
                    <ImagePlaceholder
                        label={`Campaign cover — ${name}`}
                        aspectClass="aspect-[16/10]"
                    />
                )}
            </div>

            {/* Body */}
            <div className="flex flex-col flex-1 p-6 md:p-8 gap-6">
                {/* Brand + name */}
                <div>
                    <p className="text-accent text-xs uppercase tracking-widest mb-1">
                        {brand}
                    </p>
                    <h3 className="text-white text-xl font-serif">{name}</h3>
                </div>

                {/* Metrics */}
                <div className="flex gap-8">
                    <MetricPill
                        value={metrics[0].value}
                        label={metrics[0].label}
                    />
                    <div className="w-px bg-white/10" />
                    <MetricPill
                        value={metrics[1].value}
                        label={metrics[1].label}
                    />
                </div>

                {/* CTA */}
                <Link
                    href={`/case-studies/${slug}`}
                    className="group/link mt-auto inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200 pt-4 border-t border-white/10"
                >
                    <span>View case study</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
            </div>
        </motion.article>
    );
}
