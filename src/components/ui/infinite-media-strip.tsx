"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { CatalogItem, CatalogItemType } from "@/types";
import { cn } from "@/lib/utils";

type InfiniteMediaStripProps = {
    items: CatalogItem[];
    variant: CatalogItemType | "image" | "mixed";
    speed?: number;
    direction?: "left" | "right";
    rowLabel?: string;
    className?: string;
};

function MediaCard({
    item,
    variant,
}: {
    item: CatalogItem;
    variant: CatalogItemType | "image" | "mixed";
}) {
    const isVideo =
        variant === "video" ||
        variant === "ai-ugc" ||
        item.type === "ai-ugc" ||
        (variant === "mixed" && item.type === "video");
    const isStatic = variant === "static" || item.type === "static";
    const cardSize = isStatic
        ? "w-[280px] sm:w-[340px] md:w-[420px] aspect-square"
        : "w-[200px] sm:w-[240px] md:w-[290px] aspect-[9/16]";
    const imageSizes = isStatic
        ? "(min-width: 768px) 420px, (min-width: 640px) 340px, 280px"
        : "(min-width: 768px) 290px, (min-width: 640px) 240px, 200px";

    return (
        <div
            className={cn(
                "relative flex-shrink-0 rounded-xl overflow-hidden",
                "border border-border-subtle bg-surface shadow-lg shadow-black/20",
                cardSize,
            )}
        >
            {item.imageUrl ? (
                <>
                    <Image
                        src={item.imageUrl}
                        alt={item.label ?? "Creative sample"}
                        fill
                        sizes={imageSizes}
                        loading="lazy"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent pointer-events-none" />
                    {isVideo && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="w-11 h-11 rounded-full bg-background/70 flex items-center justify-center text-foreground">
                                <Play className="w-[18px] h-[18px] fill-current ml-0.5" />
                            </span>
                        </div>
                    )}
                    {item.label && (
                        <p className="absolute bottom-3 left-3 right-3 text-[10px] uppercase tracking-[0.22em] text-foreground/85 truncate pointer-events-none">
                            {item.label}
                        </p>
                    )}
                </>
            ) : (
                <div className="absolute inset-0 flex items-center justify-center text-muted text-xs uppercase tracking-widest">
                    Sample
                </div>
            )}
        </div>
    );
}

/** Horizontally scrolling strip — pure CSS transform loop. */
export function InfiniteMediaStrip({
    items,
    variant,
    speed = 70,
    direction = "left",
    rowLabel,
    className,
}: InfiniteMediaStripProps) {
    if (items.length === 0) return null;

    const doubled = [...items, ...items];
    const scrollClass =
        direction === "left" ? "marquee-left" : "marquee-right";

    return (
        <div className={cn("relative py-4 overflow-hidden", className)}>
            {rowLabel && (
                <span className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 text-[10px] uppercase tracking-[0.3em] text-accent bg-background/90 backdrop-blur-sm px-2 py-1 rounded border border-border-subtle pointer-events-none">
                    {rowLabel}
                </span>
            )}
            <div
                className={cn(
                    "marquee-track gap-5 md:gap-6",
                    scrollClass,
                    rowLabel && "pl-28 md:pl-36",
                )}
                style={{ animationDuration: `${speed}s` }}
            >
                {doubled.map((item, i) => (
                    <MediaCard
                        key={`${item.id}-${i}`}
                        item={item}
                        variant={variant}
                    />
                ))}
            </div>
        </div>
    );
}
