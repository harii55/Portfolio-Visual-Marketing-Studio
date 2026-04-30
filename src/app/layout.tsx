import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { CalendlyProvider } from "@/components/providers/calendly-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { defaultMetadata } from "@/lib/metadata";

import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
            <body className="antialiased">
                <SmoothScrollProvider>
                    <CalendlyProvider>{children}</CalendlyProvider>
                </SmoothScrollProvider>
            </body>
        </html>
    );
}
