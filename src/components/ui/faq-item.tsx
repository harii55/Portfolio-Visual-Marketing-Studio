"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FAQ } from "@/types";

type FaqItemProps = FAQ & {
    index: number;
};

/**
 * Accessible accordion item using controlled state + Framer Motion for the
 * expand/collapse. Uses a `<button>` (not `<details>/<summary>`) so Framer
 * Motion can animate the height transition smoothly.
 */
export function FaqItem({ question, answer, index }: FaqItemProps) {
    const [open, setOpen] = useState(false);
    const id = `faq-answer-${index}`;

    return (
        <div className="border-b border-white/10">
            <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={id}
                className="w-full flex items-start justify-between gap-6 py-6 text-left group"
            >
                <span className="text-white text-base md:text-lg font-light leading-snug group-hover:text-accent transition-colors duration-200">
                    {question}
                </span>
                <span className="flex-shrink-0 mt-0.5 text-white/40 group-hover:text-accent transition-colors duration-200">
                    {open ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        id={id}
                        role="region"
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="text-muted text-base font-light leading-relaxed pb-6 pr-10">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
