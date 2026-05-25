import { BookCallButton } from "@/components/ui/book-call-button";
import { SectionMark } from "@/components/ui/section-mark";
import { siteConfig } from "@/config/site";
import { homeCopy } from "@/data/copy";

/** Colossal Itereel wordmark footer — last viewport of the homepage. */
export function Footer() {
    const year = new Date().getFullYear();
    const cta = homeCopy.footerCta;

    return (
        <footer
            id="contact"
            className="w-full pt-[120px] pb-12 px-4 md:px-12 lg:px-20 border-t border-border-subtle mt-24"
        >
            <div className="max-w-[1800px] mx-auto">
                <SectionMark number="∞" label="Index" />

                <h2 className="fx-footer-wordmark">
                    {siteConfig.name}
                    <span className="fx-footer-wordmark__dot">.</span>
                </h2>

                <div className="grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 mt-8 lg:grid-cols-[0.95fr_1.1fr_auto] lg:items-end">
                    <div>
                        <p className="eyebrow mb-4 text-accent">{cta.eyebrow}</p>
                        <h3 className="max-w-xl font-serif text-3xl leading-tight text-foreground md:text-5xl">
                            {cta.headline}
                        </h3>
                    </div>

                    <p className="max-w-xl text-body text-muted lg:pb-1">
                        {cta.body}
                    </p>

                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
                        <BookCallButton
                            label={cta.cta}
                            variant="primary"
                            className="px-8 py-3.5 text-xs"
                        />
                        <a
                            href={`mailto:${siteConfig.contactEmail}`}
                            className="text-sm text-muted underline underline-offset-4 transition-colors hover:text-foreground"
                        >
                            {cta.secondary}
                        </a>
                    </div>
                </div>

                <div className="flex flex-wrap justify-between gap-4 mt-12 pt-6 border-t border-border-subtle">
                    <p className="text-caption text-muted m-0 font-mono text-[11px] tracking-[0.18em] uppercase">
                        © {year} {siteConfig.name} · All rights reserved
                    </p>
                    <p className="text-caption text-muted m-0 font-mono text-[11px] tracking-[0.18em] uppercase">
                        {homeCopy.footer.madeWith}
                    </p>
                </div>
            </div>
        </footer>
    );
}
