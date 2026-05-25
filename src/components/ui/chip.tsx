import { cn } from "@/lib/utils";

type ChipProps = React.HTMLAttributes<HTMLSpanElement> & {
    active?: boolean;
    subtle?: boolean;
};

export function Chip({
    active = false,
    subtle = false,
    className,
    children,
    ...props
}: ChipProps) {
    return (
        <span
            className={cn(
                "chip",
                active && "chip--active",
                subtle && !active && "chip--subtle",
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
}
