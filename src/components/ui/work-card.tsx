"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { serviceCategoryLabels } from "@/data/work";
import type { WorkProject } from "@/types";

type WorkCardProps = {
    project: WorkProject;
    variant?: "default" | "editorial" | "case-study-preview";
};

export function WorkCard({ project, variant = "default" }: WorkCardProps) {
    const { slug, title, client, industry, coverImage, services, excerpt } = project;

    if (variant === "case-study-preview") {
        return (
            <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="group h-full overflow-hidden rounded-[28px] border border-border-subtle bg-background shadow-[0_18px_70px_rgba(0,0,0,0.24)] transition-all duration-300 hover:border-accent/40 hover:shadow-[0_22px_90px_rgba(255,77,61,0.12)]"
            >
                <Link href={`/work/${slug}`} className="flex h-full flex-col">
                    <div className="relative aspect-[16/11] overflow-hidden">
                        {coverImage ? (
                            <Image
                                src={coverImage}
                                alt={`${title} — ${client}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover opacity-95 transition-transform duration-700 group-hover:scale-105"
                            />
                        ) : (
                            <ImagePlaceholder
                                label={`Campaign cover — ${title}`}
                                aspectClass="aspect-[16/11]"
                                className="rounded-none"
                            />
                        )}
                    </div>

                    <div className="flex flex-1 flex-col border-t border-accent/20 bg-background p-5 transition-colors duration-300 group-hover:border-accent/45 md:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div className="min-w-0">
                                <p className="mb-2 text-[10px] uppercase tracking-[0.22em] text-accent">
                                    {client}
                                </p>
                                <h3 className="font-serif text-xl leading-tight text-foreground transition-colors group-hover:text-accent md:text-2xl">
                                    {title}
                                </h3>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-foreground/15 bg-foreground px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-background transition-transform duration-300 group-hover:-translate-y-0.5">
                                See case
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                        </div>
                        <div className="mt-auto flex flex-wrap gap-2 pt-5">
                            {services.slice(0, 2).map((s) => (
                                <span
                                    key={s}
                                    className="rounded-full border border-foreground/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-muted"
                                >
                                    {serviceCategoryLabels[s]}
                                </span>
                            ))}
                            <span className="rounded-full border border-foreground/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-muted">
                                {industry}
                            </span>
                        </div>
                    </div>
                </Link>
            </motion.article>
        );
    }

    if (variant === "editorial") {
        return (
            <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="group"
            >
                <Link href={`/work/${slug}`} className="block">
                    <div className="relative overflow-hidden rounded-2xl mb-5">
                        {coverImage ? (
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <Image
                                    src={coverImage}
                                    alt={`${title} — ${client}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        ) : (
                            <ImagePlaceholder
                                label={`${title} cover`}
                                aspectClass="aspect-[4/5]"
                            />
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                        {services.map((s) => (
                            <span
                                key={s}
                                className="text-[10px] uppercase tracking-widest text-white/40 border border-white/10 px-2 py-1 rounded-full"
                            >
                                {serviceCategoryLabels[s]}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-2xl font-serif text-white group-hover:text-accent transition-colors">
                        {title}
                    </h3>
                    <p className="text-muted text-sm mt-1">{client}</p>
                    {excerpt && (
                        <p className="text-white/40 text-sm font-light mt-2 line-clamp-2">
                            {excerpt}
                        </p>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-white/50 group-hover:text-white mt-4 transition-colors">
                        View case
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                </Link>
            </motion.article>
        );
    }

    return (
        <motion.article
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="group flex flex-col bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors duration-300"
        >
            <div className="relative overflow-hidden">
                {coverImage ? (
                    <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                            src={coverImage}
                            alt={`${title} — ${client}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                ) : (
                    <ImagePlaceholder
                        label={`${title} cover`}
                        aspectClass="aspect-[16/10]"
                    />
                )}
            </div>

            <div className="flex flex-col flex-1 p-6 md:p-8 gap-4">
                <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                        <span
                            key={s}
                            className="text-[10px] uppercase tracking-widest text-accent/80"
                        >
                            {serviceCategoryLabels[s]}
                        </span>
                    ))}
                </div>
                <div>
                    <p className="text-accent text-xs uppercase tracking-widest mb-1">
                        {client}
                    </p>
                    <h3 className="text-white text-xl font-serif">{title}</h3>
                </div>

                <Link
                    href={`/work/${slug}`}
                    className="group/link mt-auto inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200 pt-4 border-t border-white/10"
                >
                    <span>Discover the project</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
            </div>
        </motion.article>
    );
}
