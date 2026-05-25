"use client";

import { useState } from "react";
import { InfiniteMediaStrip } from "@/components/ui/infinite-media-strip";
import { staticCatalog, videoCatalog } from "@/data/creative-catalog";
import { cn } from "@/lib/utils";

const CATALOG_SPEED_SECONDS = 38;

const catalogModes = [
    { id: "video", label: "Video Ads", items: videoCatalog },
    { id: "static", label: "Static Ads", items: staticCatalog },
] as const;

type CatalogMode = (typeof catalogModes)[number]["id"];

/** Top catalog — selector, then matched-speed media row. */
export function CreativeCatalogShowcase() {
    const [activeMode, setActiveMode] = useState<CatalogMode>("video");
    const activeCatalog = catalogModes.find((mode) => mode.id === activeMode);

    return (
        <section
            className="w-full bg-background pt-8 md:pt-10 pb-0"
            aria-label="Creative catalog showcase"
        >
            <div className="flex justify-center gap-2 mb-4">
                {catalogModes.map((mode) => (
                    <button
                        key={mode.id}
                        type="button"
                        onClick={() => setActiveMode(mode.id)}
                        className={cn(
                            "rounded-full border px-5 py-2 text-[11px] uppercase tracking-[0.22em] transition-colors",
                            activeMode === mode.id
                                ? "border-accent bg-accent text-background"
                                : "border-border-subtle text-muted hover:border-border-hover hover:text-foreground",
                        )}
                    >
                        {mode.label}
                    </button>
                ))}
            </div>

            <div className="marquee-mask overflow-hidden">
                <InfiniteMediaStrip
                    items={activeCatalog?.items ?? videoCatalog}
                    variant={activeMode}
                    direction="left"
                    className="py-0"
                    speed={CATALOG_SPEED_SECONDS}
                />
            </div>
        </section>
    );
}
