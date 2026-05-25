import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
    label?: string;
    /** Tailwind aspect-ratio utility class, e.g. "aspect-video" or "aspect-[4/5]" */
    aspectClass?: string;
    className?: string;
};

/**
 * Dashed-border tile shown wherever a real image hasn't been added yet.
 * Swap it for `next/image` by setting `coverImage` (or equivalent) on the
 * data entry — the parent component conditionally renders one or the other.
 */
export function ImagePlaceholder({
    label,
    aspectClass = "aspect-video",
    className,
}: ImagePlaceholderProps) {
    return (
        <div
            className={cn(
                "w-full flex flex-col items-center justify-center gap-3",
                "rounded-sm border-2 border-dashed border-border-muted bg-surface-glass",
                "text-muted/50",
                aspectClass,
                className,
            )}
        >
            <ImageIcon className="w-8 h-8" strokeWidth={1.5} />
            {label && (
                <span className="text-xs font-light tracking-wider text-center px-4">
                    {label}
                </span>
            )}
        </div>
    );
}
