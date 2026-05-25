type SectionMarkProps = {
    number: string;
    label: string;
};

/** Monospace section stamp from the Itereel kit. */
export function SectionMark({ number, label }: SectionMarkProps) {
    return (
        <div className="fx-mark" aria-hidden>
            <span className="fx-mark__num">{number}</span>
            <span>/</span>
            <span>{label}</span>
            <span className="fx-mark__rule" />
        </div>
    );
}
