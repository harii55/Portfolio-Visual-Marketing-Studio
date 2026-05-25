"use client";

import { CalProvider } from "@/components/providers/cal-provider";
import { MarketingFX } from "@/components/providers/marketing-fx";

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <CalProvider>
            <MarketingFX />
            {children}
        </CalProvider>
    );
}
