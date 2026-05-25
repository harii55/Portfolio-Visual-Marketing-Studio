"use client";

import { useState } from "react";
import { InfiniteMediaStrip } from "@/components/ui/infinite-media-strip";
import {
    catalogByType,
    catalogTabs,
    type CatalogTabId,
} from "@/data/creative-catalog";
import { cn } from "@/lib/utils";

type TabbedCatalogShowcaseProps = {
    title?: string;
    subtitle?: string;
    className?: string;
    stripClassName?: string;
    defaultTab?: CatalogTabId;
    speed?: number;
};

export function TabbedCatalogShowcase({
    title,
    subtitle,
    className,
    stripClassName,
    defaultTab = "video",
    speed = 75,
}: TabbedCatalogShowcaseProps) {
    const [activeTab, setActiveTab] = useState<CatalogTabId>(defaultTab);
    const items = catalogByType[activeTab];

    return (
        <div className={cn("w-full", className)}>
            {(title || subtitle) && (
                <div className="text-center mb-10">
                    {title && (
                        <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-2">
                            {title}
                        </h3>
                    )}
                    {subtitle && (
                        <p className="text-muted text-sm font-light">
                            {subtitle}
                        </p>
                    )}
                </div>
            )}

            <div className="flex flex-wrap justify-center gap-2 mb-8">
                {catalogTabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "px-5 py-2.5 rounded-full text-xs uppercase tracking-widest transition-colors border",
                            activeTab === tab.id
                                ? "bg-accent text-background border-accent"
                                : "border-border-subtle text-muted hover:text-foreground hover:border-border-hover",
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div key={activeTab} className={cn("marquee-mask", stripClassName)}>
                <InfiniteMediaStrip
                    items={items}
                    variant={activeTab}
                    direction="left"
                    speed={speed}
                    className="py-0"
                />
            </div>
        </div>
    );
}
