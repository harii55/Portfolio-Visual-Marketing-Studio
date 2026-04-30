"use client";

import {
    createContext,
    useCallback,
    useContext,
    useState,
    type ReactNode,
} from "react";
import { PopupModal } from "react-calendly";
import { siteConfig } from "@/config/site";

type CalendlyContextValue = {
    openCalendly: () => void;
};

const CalendlyContext = createContext<CalendlyContextValue | null>(null);

/**
 * Mount once at the root of the tree. Any descendant can call
 * `useCalendly().openCalendly()` to trigger the global popup — there is
 * only ever one Calendly modal instance rendered on the page.
 */
export function CalendlyProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    const openCalendly = useCallback(() => setIsOpen(true), []);

    return (
        <CalendlyContext.Provider value={{ openCalendly }}>
            {children}
            {isOpen && (
                <PopupModal
                    url={siteConfig.calendlyUrl}
                    onModalClose={() => setIsOpen(false)}
                    open={isOpen}
                    rootElement={
                        typeof document !== "undefined"
                            ? document.body
                            : undefined!
                    }
                />
            )}
        </CalendlyContext.Provider>
    );
}

export function useCalendly(): CalendlyContextValue {
    const ctx = useContext(CalendlyContext);
    if (!ctx) {
        throw new Error("useCalendly must be used within CalendlyProvider");
    }
    return ctx;
}
