"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/ui/section-heading";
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
                    <SectionHeading
                        eyebrow="FAQ"
                        size="md"
                        body="Anything else on your mind? Book a call — we'll cover it in 15 minutes."
                        bodyClassName="max-w-sm"
                    >
                        Got questions?<br />
                        <span className="italic text-muted">We&apos;ve got answers.</span>
                    </SectionHeading>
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
