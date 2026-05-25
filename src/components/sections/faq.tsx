"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { FaqItem } from "@/components/ui/faq-item";
import { faqs } from "@/data/faqs";
import { defaultViewport, fadeUp, staggerContainer } from "@/lib/animations";

/**
 * FAQ accordion section — all questions sourced from `data/faqs.ts`.
 * To add, remove, or reword a question, edit the data file only.
 */
export function FAQ() {
    return (
        <Section id="faq">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                {/* Sticky heading */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={fadeUp}
                    className="lg:col-span-4 lg:sticky lg:top-32 self-start"
                >
                    <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                        FAQ
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-6">
                        Got questions?<br />
                        <span className="italic text-white/50">We&apos;ve got answers.</span>
                    </h2>
                    <p className="text-muted text-base font-light leading-relaxed">
                        Anything else on your mind? Book a call — we&apos;ll cover it in 15 minutes.
                    </p>
                </motion.div>

                {/* Accordion */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={defaultViewport}
                    variants={staggerContainer(0.06)}
                    className="lg:col-span-8"
                >
                    {faqs.map((faq, i) => (
                        <motion.div key={i} variants={fadeUp}>
                            <FaqItem
                                question={faq.question}
                                answer={faq.answer}
                                index={i}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
}
