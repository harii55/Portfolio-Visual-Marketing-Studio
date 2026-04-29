import { siteConfig } from "@/config/site";

/**
 * Site footer. Split from the contact section so the contact CTA can be
 * reused on other pages without dragging legal/social copy along.
 */
export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="max-w-[1800px] mx-auto w-full pt-24 border-t border-white/10 mt-24 px-4 md:px-12 lg:px-20 pb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div>
                    <p className="text-white font-serif text-xl mb-2">
                        {siteConfig.name}
                    </p>
                    <p className="text-muted text-sm">{siteConfig.tagline}</p>
                </div>

                <ul className="flex gap-12 text-sm text-muted uppercase tracking-widest">
                    {siteConfig.social.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-white transition-colors"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <p className="text-xs text-muted">
                    &copy; {year} {siteConfig.name} Marketing. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
