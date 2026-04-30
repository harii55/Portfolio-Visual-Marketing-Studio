"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import type { Service } from "@/types";

type ExpertiseCardProps = {
    service: Service;
};

/**
 * Service/expertise card used in the Expertise homepage section.
 * On hover the cover image scales and the arrow shifts, creating a tactile feel.
 */
export function ExpertiseCard({ service }: ExpertiseCardProps) {
    const { slug, title, tagline, description, coverImage } = service;

    return (
        <motion.article
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="group flex flex-col bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors duration-300"
        >
            {/* Image / placeholder */}
            <div className="relative overflow-hidden">
                {coverImage ? (
                    <div className="relative aspect-[16/9] overflow-hidden">
                        <Image
                            src={coverImage}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                ) : (
                    <ImagePlaceholder
                        label={`Cover — ${title}`}
                        aspectClass="aspect-[16/9]"
                    />
                )}
            </div>

            {/* Body */}
            <div className="flex flex-col flex-1 p-6 md:p-8 gap-4">
                <h3 className="text-white text-xl font-serif">{title}</h3>
                <p className="text-accent text-xs uppercase tracking-widest">{tagline}</p>
                <p className="text-muted text-sm font-light leading-relaxed flex-1">
                    {description}
                </p>

                <Link
                    href={`/expertise/${slug}`}
                    className="group/link mt-auto inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200 pt-4 border-t border-white/10"
                >
                    <span>Learn more</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
            </div>
        </motion.article>
    );
}
