"use client";

import {
    createContext,
    useCallback,
    useContext,
    type ReactNode,
} from "react";
import { siteConfig } from "@/config/site";

type CalContextValue = {
    openBooking: () => void;
};

const CalContext = createContext<CalContextValue | null>(null);

export function CalProvider({ children }: { children: ReactNode }) {
    const openBooking = useCallback(() => {
        if (typeof window === "undefined") return;

        const opened = window.open(siteConfig.bookingUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
            window.location.href = siteConfig.bookingUrl;
        }
    }, []);

    return (
        <CalContext.Provider value={{ openBooking }}>
            {children}
        </CalContext.Provider>
    );
}

export function useBooking(): CalContextValue {
    const ctx = useContext(CalContext);
    if (!ctx) {
        throw new Error("useBooking must be used within CalProvider");
    }
    return ctx;
}
