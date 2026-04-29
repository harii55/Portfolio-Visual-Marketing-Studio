/**
 * Generic utility helpers shared across the app.
 */

/**
 * Conditional className joiner. Filters falsy values so callers can write
 * `cn("base", isActive && "active")` without producing "base false".
 *
 * Note: this is a minimal alternative to `clsx + tailwind-merge`. Swap in
 * `tailwind-merge` if/when conflicting Tailwind classes become a problem.
 */
export function cn(
    ...classes: Array<string | number | false | null | undefined>
): string {
    return classes.filter(Boolean).join(" ");
}
