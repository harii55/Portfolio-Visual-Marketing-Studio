import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps<T extends ElementType = "div"> = {
    as?: T;
    delay?: number;
    className?: string;
    children?: ReactNode;
};

/** Scroll-reveal marker — animation driven by MarketingFX sweeper. */
export function Reveal<T extends ElementType = "div">({
    as,
    delay = 0,
    className,
    children,
    ...rest
}: RevealProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof RevealProps<T>>) {
    const Tag = as ?? "div";
    return (
        <Tag
            className={cn("reveal", className)}
            data-delay={delay}
            {...rest}
        >
            {children}
        </Tag>
    );
}
