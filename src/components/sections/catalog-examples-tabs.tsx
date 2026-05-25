"use client";

import { TabbedCatalogShowcase } from "@/components/sections/tabbed-catalog-showcase";

/**
 * Tabbed infinite catalog for Viral Social Proof (viralecomadz-style).
 */
export function CatalogExamplesTabs() {
    return (
        <TabbedCatalogShowcase
            title="Ad Creative Examples"
            subtitle="Creative trusted by 30,000+ ecommerce stores"
            className="mb-20"
            stripClassName="-mx-4 md:-mx-12 lg:-mx-20 overflow-hidden"
        />
    );
}
