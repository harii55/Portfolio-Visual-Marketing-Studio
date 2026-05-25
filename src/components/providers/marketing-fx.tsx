"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useBooking } from "@/components/providers/cal-provider";
import { siteConfig } from "@/config/site";

const REVEAL_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

function playReveal(
    el: HTMLElement,
    opts: {
        delay?: number;
        duration?: number;
        from?: Record<string, string>;
        to?: Record<string, string>;
    } = {},
) {
    const delay = opts.delay ?? 0;
    const duration = opts.duration ?? 800;
    const from = opts.from ?? { opacity: "0", transform: "translateY(28px)" };
    const to = opts.to ?? { opacity: "1", transform: "none" };

    Object.assign(el.style, from);

    window.setTimeout(() => {
        el.style.transition = `opacity ${duration}ms ${REVEAL_EASING}, transform ${duration}ms ${REVEAL_EASING}`;
        requestAnimationFrame(() => Object.assign(el.style, to));
    }, delay);

    window.setTimeout(() => {
        el.style.transition = "none";
        Object.assign(el.style, to);
    }, delay + duration + 300);
}

function revealEl(el: HTMLElement) {
    if (el.dataset.fxRevealed === "1") return;
    el.dataset.fxRevealed = "1";
    el.classList.add("in-view");
    const delay = parseInt(el.dataset.delay || "0", 10) * 90;
    playReveal(el, { delay });
}

function sweepReveals() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (el.dataset.fxRevealed === "1") return;
        const r = el.getBoundingClientRect();
        if (r.top < vh + 60 && r.bottom > -60) revealEl(el);
    });
}

function splitHero() {
    const h1 = document.querySelector<HTMLElement>("#home h1.text-display");
    if (!h1 || h1.dataset.fxSplit === "1") return;
    const text = h1.textContent?.trim() ?? "";
    h1.dataset.fxSplit = "1";
    const words = text.split(/\s+/);

    h1.innerHTML = words
        .map((w) => {
            const chars = [...w]
                .map((ch) => {
                    const safe =
                        ch === "<"
                            ? "&lt;"
                            : ch === ">"
                              ? "&gt;"
                              : ch === "&"
                                ? "&amp;"
                                : ch;
                    return `<span class="fx-char">${safe}</span>`;
                })
                .join("");
            return `<span class="fx-word">${chars}</span>`;
        })
        .join(" ");

    h1.querySelectorAll<HTMLElement>(".fx-char").forEach((c, i) => {
        playReveal(c, {
            delay: 120 + i * 26,
            duration: 720,
            from: {
                opacity: "0",
                transform: "translateY(0.55em) rotateX(-65deg)",
            },
            to: { opacity: "1", transform: "none" },
        });
        window.setTimeout(() => c.classList.add("fx-char--in"), 120 + i * 26);
    });
}

function mountSlash() {
    const slash = document.createElement("div");
    slash.className = "fx-slash";
    document.body.appendChild(slash);
    const timer = window.setTimeout(() => slash.remove(), 1100);

    return () => {
        window.clearTimeout(timer);
        slash.remove();
    };
}

function mountSweeper() {
    const timers = [
        window.setTimeout(sweepReveals, 60),
        window.setTimeout(sweepReveals, 400),
        window.setTimeout(sweepReveals, 1200),
    ];
    const onScroll = () => sweepReveals();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
        timers.forEach((t) => window.clearTimeout(t));
        window.removeEventListener("scroll", onScroll);
    };
}

function FloatingBookPill() {
    const { openBooking } = useBooking();
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setShown(window.scrollY > window.innerHeight * 0.65);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <button
            type="button"
            onClick={openBooking}
            className={`fx-bookpill ${shown ? "fx-bookpill--shown" : ""}`}
            aria-label="Book a call"
        >
            <span className="fx-pill-dot" aria-hidden />
            <span>Book a Call</span>
            <span aria-hidden style={{ marginLeft: 2 }}>
                →
            </span>
        </button>
    );
}

function IntroOverlay({ onDone }: { onDone: () => void }) {
    const [opened, setOpened] = useState(false);
    const [counter, setCounter] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            onDone();
            return;
        }

        const openTimer = window.setTimeout(() => setOpened(true), 50);
        const doneTimer = window.setTimeout(onDone, 2700);
        const startedAt = performance.now();
        let frame = 0;

        const tick = (now: number) => {
            const t = Math.min(1, (now - startedAt) / 1400);
            setCounter(Math.round(t * 100));
            if (t < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);

        return () => {
            window.clearTimeout(openTimer);
            window.clearTimeout(doneTimer);
            cancelAnimationFrame(frame);
        };
    }, [onDone]);

    return (
        <div id="fx-intro" className={opened ? "fx-intro--open" : undefined}>
            <div className="fx-intro__half fx-intro__half--left" />
            <div className="fx-intro__half fx-intro__half--right" />
            <div className="fx-intro__brand">
                {siteConfig.name}
                <sup>©</sup>
            </div>
            <div className="fx-intro__line">{siteConfig.tagline}</div>
            <div className="fx-intro__counter">
                {String(counter).padStart(3, "0")} → 100
            </div>
        </div>
    );
}

export function MarketingFX() {
    const pathname = usePathname();
    const [initialPathname] = useState(pathname);
    const shouldPlayIntro = initialPathname === "/";
    const [showIntro, setShowIntro] = useState(shouldPlayIntro);

    useEffect(() => {
        if (initialPathname !== "/") return;

        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }

        if (window.location.hash) {
            window.history.replaceState(null, "", "/");
        }

        window.scrollTo(0, 0);
        const resetTimer = window.setTimeout(() => window.scrollTo(0, 0), 50);

        return () => window.clearTimeout(resetTimer);
    }, [initialPathname]);

    useEffect(() => {
        if (!shouldPlayIntro) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        return mountSlash();
    }, [shouldPlayIntro]);

    useEffect(() => {
        if (pathname !== "/") return;
        const splitTimer = window.setTimeout(splitHero, 30);
        let cleanupSweeper: (() => void) | undefined;

        const sweeperMount = window.setTimeout(() => {
            cleanupSweeper = mountSweeper();
        }, 60);

        return () => {
            window.clearTimeout(splitTimer);
            window.clearTimeout(sweeperMount);
            cleanupSweeper?.();
        };
    }, [pathname]);

    return (
        <>
            {showIntro && <IntroOverlay onDone={() => setShowIntro(false)} />}
            <FloatingBookPill />
        </>
    );
}
