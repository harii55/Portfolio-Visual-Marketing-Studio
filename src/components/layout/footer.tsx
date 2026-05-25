import { BookCallButton } from "@/components/ui/book-call-button";
import { SectionMark } from "@/components/ui/section-mark";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { homeCopy } from "@/data/copy";

/** Colossal Itereel wordmark footer — last viewport of the homepage. */
export function Footer() {
    const year = new Date().getFullYear();
    const cta = homeCopy.footerCta;

    return (
        <footer
            id="contact"
            className="mt-24 flex min-h-screen w-full flex-col border-t border-border-subtle px-4 py-12 md:px-12 lg:px-20"
        >
            <div className="mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-[1800px] flex-col">
                <div className="shrink-0">
                    <SectionMark number="∞" label="Index" />

                    <h2 className="fx-footer-wordmark">
                        {siteConfig.name}
                        <span className="fx-footer-wordmark__dot">.</span>
                    </h2>
                </div>

                <div className="mt-auto grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.95fr)_auto] lg:items-end lg:gap-12">
                    <div className="min-w-0">
                        <SectionHeading
                            eyebrow={cta.eyebrow}
                            size="md"
                            headingClassName="max-w-none [--display-size:clamp(2.4rem,4vw,4.8rem)]"
                        >
                            {cta.headline}
                        </SectionHeading>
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

                <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border-subtle pt-6">
                    <p className="micro-label m-0">
                        © {year} {siteConfig.name} · All rights reserved
                    </p>
                    <p className="micro-label m-0">
                        {homeCopy.footer.madeWith}
                    </p>
                </div>
            </div>
        </footer>
    );
}
