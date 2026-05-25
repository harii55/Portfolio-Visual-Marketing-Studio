import { heroTickerItems } from "@/data/copy";

function TickerRun({ id }: { id: string }) {
    return (
        <span className="inline-flex items-center gap-14">
            {heroTickerItems.map((item, i) => (
                <span key={`${id}-${i}`} className="inline-flex items-center gap-14">
                    <span className="fx-bullet" aria-hidden />
                    {item.kind === "stat" ? (
                        <em>{item.text}</em>
                    ) : (
                        <span className="whitespace-nowrap">{item.text}</span>
                    )}
                </span>
            ))}
        </span>
    );
}

/** CSS-driven stats/services strip below the hero — no JS animation loop. */
export function HeroTicker() {
    return (
        <div className="fx-hero-ticker" aria-hidden>
            <div className="fx-hero-ticker-track">
                <TickerRun id="a" />
                <TickerRun id="b" />
            </div>
        </div>
    );
}
