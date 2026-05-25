"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Chip } from "@/components/ui/chip";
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
                className="marketing-card group h-full overflow-hidden rounded-[28px] bg-background transition-all duration-300 hover:border-border-hover hover:shadow-[var(--shadow-elevated-hover)]"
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

                    <div className="flex flex-1 flex-col border-t border-border-subtle bg-background p-5 transition-colors duration-300 group-hover:border-border-hover md:p-6">
                        <div className="flex flex-col items-start">
                            <p className="micro-label mb-2 text-accent">
                                {client}
                            </p>
                            <h3 className="font-serif text-xl leading-tight text-foreground transition-colors group-hover:text-accent md:text-2xl">
                                {title}
                            </h3>
                            <span className="chip chip--active mt-4 px-4 py-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                                See case
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                        </div>
                        <div className="mt-auto flex flex-wrap gap-2 pt-5">
                            {services.slice(0, 2).map((s) => (
                                <Chip key={s} subtle>
                                    {serviceCategoryLabels[s]}
                                </Chip>
                            ))}
                            <Chip subtle>
                                {industry}
                            </Chip>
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
                                className="chip chip--subtle"
                            >
                                {serviceCategoryLabels[s]}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-2xl font-serif text-foreground group-hover:text-accent transition-colors">
                        {title}
                    </h3>
                    <p className="text-muted text-sm mt-1">{client}</p>
                    {excerpt && (
                        <p className="text-muted text-sm font-light mt-2 line-clamp-2">
                            {excerpt}
                        </p>
                    )}
                    <span className="chip chip--active mt-4 w-fit transition-transform duration-300 group-hover:-translate-y-0.5">
                        See case
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                </Link>
            </motion.article>
        );
    }

    return (
        <motion.article
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="marketing-card group flex flex-col overflow-hidden transition-colors duration-300 hover:border-border-hover"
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
                            className="micro-label text-accent"
                        >
                            {serviceCategoryLabels[s]}
                        </span>
                    ))}
                </div>
                <div>
                    <p className="micro-label mb-1 text-accent">
                        {client}
                    </p>
                    <h3 className="text-xl font-serif text-foreground">{title}</h3>
                </div>

                <Link
                    href={`/work/${slug}`}
                    className="chip chip--active mt-auto w-fit transition-transform duration-300 hover:-translate-y-0.5"
                >
                    See case
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
            </div>
        </motion.article>
    );
}
